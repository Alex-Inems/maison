/**
 * GTM setup reference — import triggers/tags from this manifest when
 * configuring containers across projects for consistent GA4 reporting.
 *
 * GTM Container checklist:
 * 1. Tag: GA4 Configuration (Measurement ID from env)
 * 2. Tag: GA4 Event — trigger on Custom Event matching `event` dataLayer key
 * 3. Variables: DLV — event, ga4_event_name, platform, acquisition_*
 * 4. Enable Google signals + enhanced measurement in GA4 property
 */

import { AnalyticsEvents } from "./schema";

export const GTM_EVENT_MANIFEST = {
    container_notes: [
        "Use dataLayer `event` as Custom Event trigger name",
        "Map `ga4_event_name` to GA4 Event tag Event Name parameter",
        "Set `user_id` on login via User-ID feature in GA4",
        "Create audiences: registered, onboarding_complete, high_engagement",
    ],
    funnels: {
        registration: [
            AnalyticsEvents.AUTH_MODAL_OPENED,
            AnalyticsEvents.SIGN_UP_STARTED,
            AnalyticsEvents.SIGN_UP,
        ],
        login: [
            AnalyticsEvents.AUTH_MODAL_OPENED,
            AnalyticsEvents.LOGIN_STARTED,
            AnalyticsEvents.LOGIN,
        ],
        onboarding: [
            AnalyticsEvents.ONBOARDING_STARTED,
            AnalyticsEvents.ONBOARDING_STEP,
            AnalyticsEvents.ONBOARDING_COMPLETED,
            AnalyticsEvents.PROFILE_SAVED,
        ],
        marketplace: [
            AnalyticsEvents.VIEW_ITEM,
            AnalyticsEvents.SELECT_ITEM,
            AnalyticsEvents.RSVP_COMPLETED,
            AnalyticsEvents.BOOKING_COMPLETED,
            AnalyticsEvents.LOOK_SAVED,
        ],
        retention: [
            AnalyticsEvents.SESSION_RETURN,
            AnalyticsEvents.LOGIN,
            AnalyticsEvents.USER_IDENTIFIED,
        ],
    },
    ga4_custom_dimensions: [
        { name: "platform", scope: "event", parameter: "platform" },
        { name: "page_category", scope: "event", parameter: "page_category" },
        { name: "acquisition_source", scope: "event", parameter: "acquisition_source" },
        { name: "archetype", scope: "user", parameter: "archetype" },
        { name: "auth_source", scope: "event", parameter: "source" },
    ],
    search_console: [
        "Verify domain in Google Search Console",
        "Submit sitemap: https://yourdomain.com/sitemap.xml",
        "Link GA4 property to Search Console (Admin → Product links)",
    ],
} as const;
