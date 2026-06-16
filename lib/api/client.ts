import { createClient } from "@/lib/supabase/client";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export class ApiError extends Error {
    constructor(
        message: string,
        public status: number
    ) {
        super(message);
        this.name = "ApiError";
    }
}

async function getAccessToken(): Promise<string | null> {
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    return session?.access_token ?? null;
}

export async function apiFetch<T>(
    path: string,
    options: RequestInit & { auth?: boolean } = {}
): Promise<T> {
    const { auth = false, ...init } = options;
    const headers: Record<string, string> = {
        "Content-Type": "application/json",
        ...(init.headers as Record<string, string>),
    };

    if (auth) {
        const token = await getAccessToken();
        if (!token) throw new ApiError("Not authenticated", 401);
        headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`${API_URL}${path}`, { ...init, headers });

    if (!res.ok) {
        let message = res.statusText;
        try {
            const body = await res.json();
            message = body.error?.message ?? body.error ?? message;
            if (typeof message === "object") message = JSON.stringify(message);
        } catch {
            /* ignore */
        }
        throw new ApiError(String(message), res.status);
    }

    return res.json() as Promise<T>;
}

// ── Catalog ────────────────────────────────────────────────────
export async function fetchCatalog() {
    return apiFetch<{ catalog: import("@/lib/catalog").CatalogPiece[]; count: number }>("/api/catalog");
}

// ── Style DNA ────────────────────────────────────────────────────
export async function fetchStyleQuestions() {
    return apiFetch<{ questions: import("@/lib/style-dna").QuizQuestion[]; total: number }>("/api/style-dna/questions");
}

export async function computeStyleDna(answers: Record<string, number>) {
    return apiFetch<{
        archetype: import("@/lib/style-dna").StyleArchetype;
        scores: Record<string, number>;
        dimensions: import("@/lib/style-dna").StyleDimension[];
        capsuleIds: string[];
        capsule: import("@/lib/catalog").CatalogPiece[];
    }>("/api/style-dna/compute", { method: "POST", body: JSON.stringify({ answers }) });
}

export async function getStyleProfile() {
    return apiFetch<{ profile: Record<string, unknown> | null }>("/api/style-dna/profile", { auth: true });
}

export async function saveStyleProfile(payload: {
    archetype: string;
    archetype_name: string;
    scores: Record<string, number>;
    answers: Record<string, number>;
    capsule_ids: string[];
}) {
    return apiFetch("/api/style-dna/profile", {
        method: "PUT",
        auth: true,
        body: JSON.stringify(payload),
    });
}

// ── Look Studio ──────────────────────────────────────────────────
export async function fetchOccasions() {
    return apiFetch<{ occasions: { id: string; label: string }[] }>("/api/look-studio/occasions");
}

export async function computeHarmony(pieceIds: string[], occasion: string) {
    return apiFetch<import("@/lib/look-engine").HarmonyResult>("/api/look-studio/harmony", {
        method: "POST",
        body: JSON.stringify({ pieceIds, occasion }),
    });
}

export async function suggestComplements(pieceIds: string[], occasion: string, limit = 4) {
    return apiFetch<{ suggestions: import("@/lib/look-engine").StylistSuggestion[] }>("/api/look-studio/suggest", {
        method: "POST",
        body: JSON.stringify({ pieceIds, occasion, limit }),
    });
}

export async function composeLook(pieceIds: string[], occasion: string, maxPieces = 4) {
    return apiFetch<{ pieceIds: string[]; harmony: import("@/lib/look-engine").HarmonyResult }>("/api/look-studio/compose", {
        method: "POST",
        body: JSON.stringify({ pieceIds, occasion, maxPieces }),
    });
}

export async function saveLook(payload: {
    name: string;
    occasion: string;
    item_ids: string[];
    harmony_score: number;
}) {
    return apiFetch("/api/look-studio/saved", {
        method: "POST",
        auth: true,
        body: JSON.stringify(payload),
    });
}

// ── Events & RSVP ───────────────────────────────────────────────
export async function fetchEvents() {
    return apiFetch<{ events: import("@/lib/events").MaisonEvent[] }>("/api/events/events");
}

export async function fetchRsvps() {
    return apiFetch<{ rsvps: import("@/lib/types/database").EventRsvp[] }>("/api/events/rsvps", { auth: true });
}

export async function submitRsvp(eventId: string, guests: number, notes?: string) {
    return apiFetch<{ rsvp: import("@/lib/types/database").EventRsvp }>("/api/events/rsvps", {
        method: "POST",
        auth: true,
        body: JSON.stringify({ event_id: eventId, guests, notes }),
    });
}

export async function cancelRsvp(eventId: string) {
    return apiFetch(`/api/events/rsvps/${eventId}`, { method: "DELETE", auth: true });
}

// ── Bookings ─────────────────────────────────────────────────────
export async function fetchBookingOptions() {
    return apiFetch<{ services: string[]; times: string[] }>("/api/bookings/options");
}

export async function fetchBookings() {
    return apiFetch<{ bookings: import("@/lib/types/database").Booking[] }>("/api/bookings", { auth: true });
}

export async function fetchHomepageContent() {
    return apiFetch<{
        featured: { image: string; title: string; category: string; price: string }[];
        trending: { image: string; name: string; category: string; price: string; badge: boolean }[];
        categories: { name: string; photo: string }[];
        journal: { title: string; description: string; image: string; number: string }[];
        lookbook: { photo: string; alt: string; label?: string; large?: boolean; wide?: boolean }[];
        values: { title: string; desc: string; photo: string }[];
        philosophy: { headline: string; body: string; pillars: { title: string; text: string }[] };
    }>("/api/content/homepage");
}

export async function createBooking(payload: {
    service_type: string;
    appointment_date: string;
    appointment_time: string;
    notes?: string;
}) {
    return apiFetch("/api/bookings", {
        method: "POST",
        auth: true,
        body: JSON.stringify(payload),
    });
}
