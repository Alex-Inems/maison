const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const STORAGE_KEY = "maison_attribution";
const LAST_VISIT_KEY = "maison_last_visit";

export interface AttributionData {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
    landing_page?: string;
    referrer?: string;
    captured_at: string;
}

export function captureAttribution(search: string, pathname: string): AttributionData | null {
    if (typeof window === "undefined") return null;

    const params = new URLSearchParams(search);
    const hasUtm = UTM_KEYS.some((k) => params.get(k));

    if (!hasUtm && sessionStorage.getItem(STORAGE_KEY)) {
        return null;
    }

    const data: AttributionData = {
        captured_at: new Date().toISOString(),
        landing_page: pathname,
        referrer: document.referrer || undefined,
    };

    for (const key of UTM_KEYS) {
        const val = params.get(key);
        if (val) {
            if (key === "utm_source") data.utm_source = val;
            else if (key === "utm_medium") data.utm_medium = val;
            else if (key === "utm_campaign") data.utm_campaign = val;
            else if (key === "utm_term") data.utm_term = val;
            else if (key === "utm_content") data.utm_content = val;
        }
    }

    if (hasUtm || !sessionStorage.getItem(STORAGE_KEY)) {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return data;
    }

    return null;
}

export function getStoredAttribution(): AttributionData | null {
    if (typeof window === "undefined") return null;
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as AttributionData) : null;
    } catch {
        return null;
    }
}

export function getDaysSinceLastVisit(): number | undefined {
    if (typeof window === "undefined") return undefined;
    const last = localStorage.getItem(LAST_VISIT_KEY);
    if (!last) return undefined;
    const diff = Date.now() - new Date(last).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function markVisit(): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(LAST_VISIT_KEY, new Date().toISOString());
}

export function isReturningVisitor(): boolean {
    if (typeof window === "undefined") return false;
    return !!localStorage.getItem(LAST_VISIT_KEY);
}
