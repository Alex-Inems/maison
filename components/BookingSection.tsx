"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, CheckCircle } from "lucide-react";
import { createBooking } from "@/lib/api/client";
import { useAuth } from "./AuthContext";
import { BOOKING_SERVICES, BOOKING_TIMES } from "@/lib/types/database";
import { AnalyticsEvents, track } from "@/lib/analytics";

export default function BookingSection() {
    const { user, isAuthenticated } = useAuth();
    const [serviceType, setServiceType] = useState<string>(BOOKING_SERVICES[0]);
    const [appointmentDate, setAppointmentDate] = useState("");
    const [appointmentTime, setAppointmentTime] = useState<string>(BOOKING_TIMES[0]);
    const [notes, setNotes] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setSubmitting(true);
        setError(null);

        try {
            await createBooking({
                service_type: serviceType,
                appointment_date: appointmentDate,
                appointment_time: appointmentTime,
                notes: notes || undefined,
            });
            setSuccess(true);
            track(AnalyticsEvents.BOOKING_COMPLETED, {
                service_type: serviceType,
                appointment_date: appointmentDate,
            });
            setNotes("");
            setAppointmentDate("");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Booking failed");
        } finally {
            setSubmitting(false);
        }
    };

    if (success) {
        return (
            <section className="py-32 px-8 bg-stone-50">
                <div className="max-w-xl mx-auto text-center">
                    <CheckCircle className="w-16 h-16 text-crimson mx-auto mb-8" />
                    <h2 className="text-4xl font-didot italic mb-4">Appointment Requested</h2>
                    <p className="text-gray-500 font-light mb-8">
                        Our concierge team will confirm your booking shortly. View all appointments on your bookings page.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link href="/bookings" className="bg-crimson text-white px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-black transition-colors">
                            My Bookings
                        </Link>
                        <button onClick={() => setSuccess(false)} className="border border-gray-300 px-8 py-4 text-xs uppercase tracking-[0.2em] hover:border-crimson transition-colors">
                            Book Another
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-stone-50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10 sm:mb-16">
                    <span className="text-crimson text-xs tracking-[0.4em] uppercase font-bold">Concierge</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-didot italic mt-3 sm:mt-4 mb-4 sm:mb-6">Book an Appointment</h2>
                    <p className="text-gray-500 font-light max-w-lg mx-auto">
                        Reserve a private session with our stylists, schedule a fitting, or preview our latest collection.
                    </p>
                </div>

                {!isAuthenticated ? (
                    <div className="bg-white p-12 text-center border border-gray-100 shadow-sm">
                        <p className="text-gray-500 mb-6">Sign in to request a private appointment at Maison Rouge.</p>
                        <Link href="/bookings" className="inline-block bg-crimson text-white px-12 py-4 text-xs uppercase tracking-[0.2em] hover:bg-black transition-colors">
                            Sign In to Book
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 border border-gray-100 shadow-sm space-y-8">
                        {error && <p className="text-sm text-crimson bg-red-50 px-4 py-3">{error}</p>}

                        <div>
                            <label className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-400 mb-3">
                                <Calendar className="w-4 h-4" /> Service
                            </label>
                            <select
                                value={serviceType}
                                onChange={(e) => setServiceType(e.target.value)}
                                onFocus={() => track(AnalyticsEvents.BOOKING_STARTED, { service_type: serviceType })}
                                className="w-full border-b border-gray-200 py-3 bg-transparent focus:outline-none focus:border-crimson transition-colors"
                            >
                                {BOOKING_SERVICES.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <label className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-400 mb-3">
                                    <Calendar className="w-4 h-4" /> Date
                                </label>
                                <input
                                    type="date"
                                    required
                                    min={new Date().toISOString().split("T")[0]}
                                    value={appointmentDate}
                                    onChange={(e) => setAppointmentDate(e.target.value)}
                                    className="w-full border-b border-gray-200 py-3 bg-transparent focus:outline-none focus:border-crimson transition-colors"
                                />
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-400 mb-3">
                                    <Clock className="w-4 h-4" /> Time
                                </label>
                                <select
                                    value={appointmentTime}
                                    onChange={(e) => setAppointmentTime(e.target.value)}
                                    className="w-full border-b border-gray-200 py-3 bg-transparent focus:outline-none focus:border-crimson transition-colors"
                                >
                                    {BOOKING_TIMES.map((t) => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-3 block">Notes (optional)</label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                rows={3}
                                placeholder="Any special requests..."
                                className="w-full border border-gray-200 p-4 bg-transparent focus:outline-none focus:border-crimson transition-colors resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-crimson text-white py-4 hover:bg-black transition-colors uppercase tracking-[0.2em] text-xs font-medium disabled:opacity-60"
                        >
                            {submitting ? "Submitting..." : "Request Appointment"}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}
