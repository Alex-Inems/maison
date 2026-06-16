"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/AuthContext";
import {
    AnalyticsEvents,
    track,
    identifyUser,
    resetUser,
    captureAttribution,
    getDaysSinceLastVisit,
    isReturningVisitor,
    markVisit,
    pageCategoryFromPath,
} from "@/lib/analytics";

export default function AnalyticsProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { user } = useAuth();
    const identifiedRef = useRef<string | null>(null);
    const pageRef = useRef<string | null>(null);

    // Attribution + retention on first load
    useEffect(() => {
        const attribution = captureAttribution(window.location.search, pathname);
        if (attribution?.utm_source) {
            track(AnalyticsEvents.UTM_CAPTURED, {
                utm_source: attribution.utm_source,
                utm_medium: attribution.utm_medium,
                utm_campaign: attribution.utm_campaign,
                utm_term: attribution.utm_term,
                utm_content: attribution.utm_content,
            });
        }

        if (isReturningVisitor()) {
            track(AnalyticsEvents.SESSION_RETURN, {
                days_since_last_visit: getDaysSinceLastVisit(),
            });
        }
        markVisit();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // SPA page views
    useEffect(() => {
        if (pageRef.current === pathname) return;
        pageRef.current = pathname;

        track(AnalyticsEvents.PAGE_VIEW, {
            page_path: pathname,
            page_title: document.title,
            page_category: pageCategoryFromPath(pathname),
        });

        if (pathname === "/look-studio") {
            track(AnalyticsEvents.LOOK_STUDIO_OPENED, {});
        }
        if (pathname === "/style-dna") {
            track(AnalyticsEvents.ONBOARDING_STARTED, { flow: "style_dna" });
        }
    }, [pathname]);

    // Re-capture UTMs when query changes
    useEffect(() => {
        captureAttribution(searchParams.toString() ? `?${searchParams.toString()}` : "", pathname);
    }, [searchParams, pathname]);

    // User identity for retention cohorts
    useEffect(() => {
        if (user && identifiedRef.current !== user.id) {
            identifiedRef.current = user.id;

            const pending = sessionStorage.getItem("pending_auth_event");
            if (pending) {
                sessionStorage.removeItem("pending_auth_event");
                const [action, method] = pending.split(":") as ["login" | "signup", "google"];
                if (action === "login") {
                    track(AnalyticsEvents.LOGIN, { method, source: "oauth_callback" });
                } else {
                    track(AnalyticsEvents.SIGN_UP, { method, source: "oauth_callback" });
                }
            }

            identifyUser(user.id, { user_role: user.role });
            track(AnalyticsEvents.USER_IDENTIFIED, { user_role: user.role });
        }
        if (!user && identifiedRef.current) {
            identifiedRef.current = null;
            resetUser();
        }
    }, [user]);

    return children;
}
