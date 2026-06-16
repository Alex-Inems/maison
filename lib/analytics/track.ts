import {
    ANALYTICS_PLATFORM,
    type AnalyticsEventName,
    type EventParamMap,
    type UserProperties,
    GA4_EVENT_ALIASES,
} from "./schema";
import { getStoredAttribution } from "./attribution";

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
    }
}

function dataLayer(): Record<string, unknown>[] {
    if (typeof window === "undefined") return [];
    window.dataLayer = window.dataLayer ?? [];
    return window.dataLayer;
}

function basePayload(): Record<string, unknown> {
    const attribution = getStoredAttribution();
    return {
        platform: ANALYTICS_PLATFORM,
        timestamp: new Date().toISOString(),
        ...(attribution && {
            acquisition_source: attribution.utm_source ?? "(direct)",
            acquisition_medium: attribution.utm_medium ?? "(none)",
            acquisition_campaign: attribution.utm_campaign,
        }),
    };
}

/** Push a typed event to GTM dataLayer */
export function track<E extends AnalyticsEventName>(
    event: E,
    params: EventParamMap[E]
): void {
    if (typeof window === "undefined") return;
    if (!process.env.NEXT_PUBLIC_GTM_ID) return;

    const ga4Event = GA4_EVENT_ALIASES[event] ?? event;

    dataLayer().push({
        event,
        ga4_event_name: ga4Event,
        ...basePayload(),
        ...params,
    });
}

/** Set GA4 user properties (call after login / profile update) */
export function identifyUser(userId: string, properties?: UserProperties): void {
    if (typeof window === "undefined") return;
    if (!process.env.NEXT_PUBLIC_GTM_ID) return;

    dataLayer().push({
        event: "user_identified",
        user_id: userId,
        ...basePayload(),
        user_properties: properties ?? {},
    });
}

/** Clear user on logout */
export function resetUser(): void {
    if (typeof window === "undefined") return;
    dataLayer().push({ event: "user_reset", platform: ANALYTICS_PLATFORM });
}

export function isAnalyticsEnabled(): boolean {
    return !!process.env.NEXT_PUBLIC_GTM_ID;
}
