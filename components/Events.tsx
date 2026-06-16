"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { img } from "@/lib/images";
import type { MaisonEvent } from "@/lib/events";
import { fetchEvents, fetchRsvps, submitRsvp as apiSubmitRsvp, cancelRsvp } from "@/lib/api/client";
import { useAuth } from "@/components/AuthContext";
import AuthModal from "@/components/AuthModal";
import type { EventRsvp } from "@/lib/types/database";
import { AnalyticsEvents, track } from "@/lib/analytics";

export default function Events() {
    const { user, isAuthenticated, loading: authLoading } = useAuth();
    const [events, setEvents] = useState<MaisonEvent[]>([]);
    const [rsvps, setRsvps] = useState<Record<string, EventRsvp>>({});
    const [loadingRsvps, setLoadingRsvps] = useState(true);
    const [pendingEventId, setPendingEventId] = useState<string | null>(null);
    const [authOpen, setAuthOpen] = useState(false);
    const [activeEventId, setActiveEventId] = useState<string | null>(null);
    const [guests, setGuests] = useState(1);
    const [notes, setNotes] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [toast, setToast] = useState<string | null>(null);

    const loadRsvps = useCallback(async () => {
        if (!user) {
            setRsvps({});
            setLoadingRsvps(false);
            return;
        }

        setLoadingRsvps(true);
        try {
            const { rsvps: rows } = await fetchRsvps();
            const map: Record<string, EventRsvp> = {};
            for (const row of rows) {
                const r = row as unknown as EventRsvp;
                map[r.event_id] = r;
            }
            setRsvps(map);
        } catch {
            setRsvps({});
        }
        setLoadingRsvps(false);
    }, [user]);

    useEffect(() => {
        fetchEvents().then((data) => setEvents(data.events));
    }, []);

    useEffect(() => {
        loadRsvps();
    }, [loadRsvps]);

    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 4000);
        return () => clearTimeout(timer);
    }, [toast]);

    const submitRsvp = useCallback(
        async (eventId: string, guestCount = guests, rsvpNotes = notes) => {
            const event = events.find((e) => e.id === eventId);
            if (!event || !user) return false;

            setSubmitting(true);
            setError(null);

            try {
                const { rsvp: data } = await apiSubmitRsvp(eventId, guestCount, rsvpNotes);
                if (data) {
                    setRsvps((prev) => ({ ...prev, [event.id]: data }));
                }
                setActiveEventId(null);
                setGuests(1);
                setNotes("");
                setToast(`You're confirmed for ${event.title}`);
                track(AnalyticsEvents.RSVP_COMPLETED, {
                    event_id: event.id,
                    event_title: event.title,
                    guests: guestCount,
                });
                return true;
            } catch (err) {
                setError(err instanceof Error ? err.message : "RSVP failed");
                return false;
            } finally {
                setSubmitting(false);
            }
        },
        [user, guests, notes, events]
    );

    useEffect(() => {
        if (user && pendingEventId) {
            setActiveEventId(pendingEventId);
            setPendingEventId(null);
            setAuthOpen(false);
        }
    }, [user, pendingEventId]);

    const handleRsvpClick = (eventId: string) => {
        setError(null);
        const event = events.find((e) => e.id === eventId);
        if (event) {
            track(AnalyticsEvents.RSVP_STARTED, { event_id: event.id, event_title: event.title });
        }
        if (!isAuthenticated) {
            setPendingEventId(eventId);
            setAuthOpen(true);
            return;
        }
        setActiveEventId(eventId);
        setGuests(1);
        setNotes("");
    };

    const handleCancelRsvp = async (eventId: string) => {
        const existing = rsvps[eventId];
        if (!user || !existing) return;

        setSubmitting(true);
        setError(null);

        try {
            await cancelRsvp(eventId);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Cancel failed");
            setSubmitting(false);
            return;
        }

        setSubmitting(false);

        setRsvps((prev) => {
            const next = { ...prev };
            delete next[eventId];
            return next;
        });
        setToast("RSVP cancelled");
        const event = events.find((e) => e.id === eventId);
        if (event) {
            track(AnalyticsEvents.RSVP_CANCELLED, { event_id: event.id, event_title: event.title });
        }
    };

    const activeEvent = events.find((e) => e.id === activeEventId);

    return (
        <>
            <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10 sm:mb-16 border-b border-black pb-4">
                        <h2 className="text-3xl sm:text-4xl font-didot italic">Maison Events</h2>
                        <span className="text-xs font-sans font-bold uppercase tracking-widest text-gray-400">
                            {events.length} upcoming events
                        </span>
                    </div>

                    {toast && (
                        <p className="mb-6 text-sm text-green-800 bg-green-50 border border-green-200 px-4 py-3">
                            {toast}
                        </p>
                    )}
                    {error && (
                        <p className="mb-6 text-sm text-crimson bg-red-50 px-4 py-3">{error}</p>
                    )}

                    <div className="space-y-8 sm:space-y-12">
                        {events.map((evt) => {
                            const confirmed = !!rsvps[evt.id];
                            const busy = submitting && activeEventId === evt.id;

                            return (
                                <div
                                    key={evt.id}
                                    className="grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr_auto] md:grid-cols-4 gap-4 sm:gap-8 items-center group"
                                >
                                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:col-span-1 md:w-full md:h-24 overflow-hidden rounded-sm shrink-0">
                                        <img
                                            src={img(evt.photo, 400, 300)}
                                            alt={evt.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                        />
                                    </div>
                                    <div className="font-didot text-3xl sm:text-4xl md:text-5xl text-gray-300 group-hover:text-crimson transition">
                                        {evt.date}
                                    </div>
                                    <div className="col-span-2 md:col-span-1">
                                        <h3 className="text-xl sm:text-2xl font-didot italic mb-2">{evt.title}</h3>
                                        <p className="text-sm font-sans tracking-widest uppercase text-gray-500">{evt.loc}</p>
                                        {confirmed && (
                                            <p className="mt-2 text-xs uppercase tracking-widest text-crimson flex items-center gap-1">
                                                <Check className="w-3 h-3" />
                                                Confirmed · {rsvps[evt.id].guests} guest{rsvps[evt.id].guests > 1 ? "s" : ""}
                                            </p>
                                        )}
                                    </div>
                                    <div className="col-span-2 md:col-span-1 text-left sm:text-right flex flex-wrap gap-2 sm:justify-end">
                                        {authLoading || loadingRsvps ? (
                                            <span className="inline-flex items-center gap-2 text-xs text-gray-400 uppercase tracking-widest">
                                                <Loader2 className="w-3 h-3 animate-spin" />
                                                Loading
                                            </span>
                                        ) : confirmed ? (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => handleRsvpClick(evt.id)}
                                                    className="text-xs font-bold uppercase border border-black px-6 py-3 hover:bg-black hover:text-white transition"
                                                >
                                                    Update
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleCancelRsvp(evt.id)}
                                                    disabled={busy}
                                                    className="text-xs font-bold uppercase border border-gray-300 text-gray-500 px-6 py-3 hover:border-crimson hover:text-crimson transition disabled:opacity-60"
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => handleRsvpClick(evt.id)}
                                                className="text-xs font-bold uppercase border border-black px-6 py-3 hover:bg-black hover:text-white transition"
                                            >
                                                RSVP
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <AuthModal isOpen={authOpen} onClose={() => { setAuthOpen(false); setPendingEventId(null); }} source="events_rsvp" />

            {activeEvent && isAuthenticated && (
                <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                        onClick={() => !submitting && setActiveEventId(null)}
                    />
                    <div className="relative w-full max-w-md bg-white p-8 sm:p-10 shadow-2xl">
                        <h3 className="text-2xl sm:text-3xl font-didot italic mb-2">RSVP</h3>
                        <p className="text-gray-500 text-sm mb-6">{activeEvent.title} · {activeEvent.date}</p>

                        <form
                            onSubmit={async (e) => {
                                e.preventDefault();
                                await submitRsvp(activeEvent.id);
                            }}
                            className="space-y-6"
                        >
                            <div>
                                <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">
                                    Number of guests
                                </label>
                                <select
                                    value={guests}
                                    onChange={(e) => setGuests(Number(e.target.value))}
                                    className="w-full border-b border-gray-200 py-3 bg-transparent focus:outline-none focus:border-crimson"
                                >
                                    {[1, 2, 3, 4, 5, 6].map((n) => (
                                        <option key={n} value={n}>{n}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">
                                    Notes (optional)
                                </label>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    rows={3}
                                    placeholder="Dietary needs, plus-one name..."
                                    className="w-full border border-gray-200 p-3 bg-transparent focus:outline-none focus:border-crimson resize-none text-sm"
                                />
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setActiveEventId(null)}
                                    disabled={submitting}
                                    className="flex-1 border border-gray-300 py-3 text-xs uppercase tracking-[0.2em] hover:border-black transition disabled:opacity-60"
                                >
                                    Close
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 bg-crimson text-white py-3 text-xs uppercase tracking-[0.2em] hover:bg-black transition disabled:opacity-60"
                                >
                                    {submitting ? "Saving..." : "Confirm RSVP"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
