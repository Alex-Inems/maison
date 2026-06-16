export type UserRole = "admin" | "client";

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export type RsvpStatus = "confirmed" | "cancelled";

export interface Profile {
    id: string;
    email: string;
    name: string | null;
    role: UserRole;
    created_at: string;
}

export interface Booking {
    id: string;
    user_id: string;
    service_type: string;
    appointment_date: string;
    appointment_time: string;
    status: BookingStatus;
    notes: string | null;
    created_at: string;
    profiles?: Pick<Profile, "name" | "email">;
}

export interface EventRsvp {
    id: string;
    user_id: string;
    event_id: string;
    event_title: string;
    event_date: string;
    guests: number;
    status: RsvpStatus;
    notes: string | null;
    created_at: string;
    profiles?: Pick<Profile, "name" | "email">;
}

export interface SavedLook {
    id: string;
    user_id: string;
    name: string;
    occasion: string;
    item_ids: string[];
    harmony_score: number;
    created_at: string;
}

export interface StyleProfile {
    id: string;
    user_id: string;
    archetype: string;
    archetype_name: string;
    scores: Record<string, number>;
    answers: Record<string, number>;
    capsule_ids: string[];
    created_at: string;
    updated_at: string;
}

export const BOOKING_SERVICES = [
    "Private Styling Session",
    "Haute Couture Fitting",
    "Boutique Appointment",
    "Collection Preview",
    "Alterations Consultation",
] as const;

export const BOOKING_TIMES = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
] as const;

export const ADMIN_TABLES = [
    { name: "profiles", label: "Profiles", description: "User accounts and roles" },
    { name: "bookings", label: "Bookings", description: "Client appointment requests" },
    { name: "event_rsvps", label: "Event RSVPs", description: "Guest responses for Maison events" },
    { name: "style_profiles", label: "Style Profiles", description: "Client Style DNA archetype results" },
    { name: "saved_looks", label: "Saved Looks", description: "Look Studio compositions" },
] as const;
