/**
 * Maison Rouge — canonical analytics event schema
 *
 * Designed for GA4 via Google Tag Manager (dataLayer).
 * Reuse this schema across consumer platforms for consistent reporting:
 * acquisition → registration → onboarding → engagement → retention
 */

export const ANALYTICS_PLATFORM = "maison_rouge" as const;

/** GA4 / GTM event names (snake_case) */
export const AnalyticsEvents = {
    // ── Acquisition ──────────────────────────────────────────────
    PAGE_VIEW: "page_view",
    UTM_CAPTURED: "utm_captured",
    OUTBOUND_CLICK: "outbound_click",
    CTA_CLICK: "cta_click",

    // ── Registration funnel ──────────────────────────────────────
    AUTH_MODAL_OPENED: "auth_modal_opened",
    AUTH_METHOD_SELECTED: "auth_method_selected",
    SIGN_UP_STARTED: "sign_up_started",
    SIGN_UP: "sign_up",
    SIGN_UP_FAILED: "sign_up_failed",
    LOGIN_STARTED: "login_started",
    LOGIN: "login",
    LOGIN_FAILED: "login_failed",

    // ── Onboarding ───────────────────────────────────────────────
    ONBOARDING_STARTED: "onboarding_started",
    ONBOARDING_STEP: "onboarding_step",
    ONBOARDING_COMPLETED: "onboarding_completed",
    PROFILE_SAVED: "profile_saved",

    // ── Marketplace / platform engagement ────────────────────────
    VIEW_ITEM: "view_item",
    SELECT_ITEM: "select_item",
    VIEW_COLLECTION: "view_collection",
    RSVP_STARTED: "rsvp_started",
    RSVP_COMPLETED: "rsvp_completed",
    RSVP_CANCELLED: "rsvp_cancelled",
    BOOKING_STARTED: "booking_started",
    BOOKING_COMPLETED: "booking_completed",
    LOOK_STUDIO_OPENED: "look_studio_opened",
    LOOK_PIECE_TOGGLED: "look_piece_toggled",
    LOOK_AI_COMPOSE: "look_ai_compose",
    LOOK_SAVED: "look_saved",
    EXPERIENCE_SHARED: "experience_shared",
    NEWSLETTER_SUBSCRIBE: "newsletter_subscribe",

    // ── Retention ────────────────────────────────────────────────
    USER_IDENTIFIED: "user_identified",
    SESSION_RETURN: "session_return",
    LOGOUT: "logout",
} as const;

export type AnalyticsEventName = (typeof AnalyticsEvents)[keyof typeof AnalyticsEvents];

/** User properties synced to GA4 on identify */
export interface UserProperties {
    user_role?: "client" | "admin";
    has_style_profile?: boolean;
    archetype?: string;
    signup_method?: "email" | "google";
}

/** Per-event parameter contracts */
export interface EventParamMap {
    [AnalyticsEvents.PAGE_VIEW]: {
        page_path: string;
        page_title?: string;
        page_category: PageCategory;
    };
    [AnalyticsEvents.UTM_CAPTURED]: {
        utm_source?: string;
        utm_medium?: string;
        utm_campaign?: string;
        utm_term?: string;
        utm_content?: string;
    };
    [AnalyticsEvents.OUTBOUND_CLICK]: {
        link_url: string;
        link_text?: string;
    };
    [AnalyticsEvents.CTA_CLICK]: {
        cta_name: string;
        cta_location: string;
        destination_path?: string;
    };
    [AnalyticsEvents.AUTH_MODAL_OPENED]: {
        source: string;
    };
    [AnalyticsEvents.AUTH_METHOD_SELECTED]: {
        method: "email" | "google";
        intent: "login" | "signup";
    };
    [AnalyticsEvents.SIGN_UP_STARTED]: {
        method: "email" | "google";
        source?: string;
    };
    [AnalyticsEvents.SIGN_UP]: {
        method: "email" | "google";
        source?: string;
    };
    [AnalyticsEvents.SIGN_UP_FAILED]: {
        method: "email" | "google";
        error_code?: string;
    };
    [AnalyticsEvents.LOGIN_STARTED]: {
        method: "email" | "google";
        source?: string;
    };
    [AnalyticsEvents.LOGIN]: {
        method: "email" | "google";
        source?: string;
    };
    [AnalyticsEvents.LOGIN_FAILED]: {
        method: "email" | "google";
        error_code?: string;
    };
    [AnalyticsEvents.ONBOARDING_STARTED]: {
        flow: "style_dna";
    };
    [AnalyticsEvents.ONBOARDING_STEP]: {
        flow: "style_dna";
        step_index: number;
        step_id: string;
        step_total: number;
    };
    [AnalyticsEvents.ONBOARDING_COMPLETED]: {
        flow: "style_dna";
        archetype_id: string;
        archetype_name: string;
    };
    [AnalyticsEvents.PROFILE_SAVED]: {
        profile_type: "style_dna" | "look";
        archetype_id?: string;
        harmony_score?: number;
    };
    [AnalyticsEvents.VIEW_ITEM]: {
        item_id: string;
        item_name: string;
        item_category: string;
        price?: number;
    };
    [AnalyticsEvents.SELECT_ITEM]: {
        item_id: string;
        item_name: string;
        item_category: string;
        context: string;
    };
    [AnalyticsEvents.VIEW_COLLECTION]: {
        collection_id: string;
        collection_name: string;
    };
    [AnalyticsEvents.RSVP_STARTED]: {
        event_id: string;
        event_title: string;
    };
    [AnalyticsEvents.RSVP_COMPLETED]: {
        event_id: string;
        event_title: string;
        guests: number;
    };
    [AnalyticsEvents.RSVP_CANCELLED]: {
        event_id: string;
        event_title: string;
    };
    [AnalyticsEvents.BOOKING_STARTED]: {
        service_type?: string;
    };
    [AnalyticsEvents.BOOKING_COMPLETED]: {
        service_type: string;
        appointment_date: string;
    };
    [AnalyticsEvents.LOOK_STUDIO_OPENED]: Record<string, never>;
    [AnalyticsEvents.LOOK_PIECE_TOGGLED]: {
        item_id: string;
        action: "add" | "remove";
        look_size: number;
    };
    [AnalyticsEvents.LOOK_AI_COMPOSE]: {
        occasion: string;
        piece_count: number;
        harmony_score: number;
    };
    [AnalyticsEvents.LOOK_SAVED]: {
        occasion: string;
        piece_count: number;
        harmony_score: number;
        look_name: string;
    };
    [AnalyticsEvents.EXPERIENCE_SHARED]: {
        experience: "style_dna" | "look_studio";
        archetype_name?: string;
    };
    [AnalyticsEvents.NEWSLETTER_SUBSCRIBE]: {
        location: string;
    };
    [AnalyticsEvents.USER_IDENTIFIED]: {
        user_role: "client" | "admin";
    };
    [AnalyticsEvents.SESSION_RETURN]: {
        days_since_last_visit?: number;
    };
    [AnalyticsEvents.LOGOUT]: Record<string, never>;
}

export type PageCategory =
    | "marketing"
    | "experience"
    | "commerce"
    | "account"
    | "admin"
    | "auth";

export function pageCategoryFromPath(path: string): PageCategory {
    if (path.startsWith("/admin")) return "admin";
    if (path.startsWith("/auth")) return "auth";
    if (path === "/bookings") return "account";
    if (path === "/style-dna" || path === "/look-studio") return "experience";
    if (path === "/collections" || path === "/new-season") return "commerce";
    return "marketing";
}

/** Maps internal events → GA4 recommended event names where applicable */
export const GA4_EVENT_ALIASES: Partial<Record<AnalyticsEventName, string>> = {
    [AnalyticsEvents.SIGN_UP]: "sign_up",
    [AnalyticsEvents.LOGIN]: "login",
    [AnalyticsEvents.VIEW_ITEM]: "view_item",
    [AnalyticsEvents.SELECT_ITEM]: "select_item",
};
