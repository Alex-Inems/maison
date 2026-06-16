"use client";

import { useEffect, useState } from "react";
import { fetchBookings } from "@/lib/api/client";
import { useAuth } from "@/components/AuthContext";
import AuthModal from "@/components/AuthModal";
import type { Booking } from "@/lib/types/database";
import BookingSection from "@/components/BookingSection";

const STATUS_STYLES: Record<string, string> = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    confirmed: "bg-green-50 text-green-700 border-green-200",
    cancelled: "bg-red-50 text-crimson border-red-200",
    completed: "bg-gray-50 text-gray-600 border-gray-200",
};

export default function BookingsPage() {
    const { isAuthenticated, loading } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loadingBookings, setLoadingBookings] = useState(true);
    const [authOpen, setAuthOpen] = useState(false);

    useEffect(() => {
        if (!isAuthenticated) {
            setLoadingBookings(false);
            return;
        }

        fetchBookings()
            .then(({ bookings: data }) => setBookings(data ?? []))
            .catch(() => setBookings([]))
            .finally(() => setLoadingBookings(false));
    }, [isAuthenticated]);

    if (loading) return null;

    return (
        <div className="pt-32 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-20">
                <span className="text-crimson text-xs tracking-[0.4em] uppercase font-bold">Concierge</span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-didot italic mt-3 sm:mt-4 mb-4 sm:mb-6">Bookings</h1>
                <p className="text-gray-500 font-light">Manage your Maison Rouge appointments.</p>
            </div>

            {isAuthenticated && (
                <div className="max-w-4xl mx-auto px-8 mb-20">
                    <h2 className="text-2xl font-didot italic mb-8">Your Appointments</h2>
                    {loadingBookings ? (
                        <p className="text-gray-400 text-sm">Loading...</p>
                    ) : bookings.length === 0 ? (
                        <p className="text-gray-400 font-light italic">No appointments yet.</p>
                    ) : (
                        <div className="space-y-4">
                            {bookings.map((b) => (
                                <div key={b.id} className="border border-gray-100 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white">
                                    <div>
                                        <p className="font-didot italic text-xl">{b.service_type}</p>
                                        <p className="text-sm text-gray-500 mt-1">
                                            {new Date(b.appointment_date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at {b.appointment_time}
                                        </p>
                                        {b.notes && <p className="text-sm text-gray-400 mt-2 italic">{b.notes}</p>}
                                    </div>
                                    <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 border ${STATUS_STYLES[b.status]}`}>
                                        {b.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {!isAuthenticated && (
                <div className="max-w-xl mx-auto px-8 mb-12 text-center">
                    <p className="text-gray-500 mb-6">Sign in to book and manage your appointments.</p>
                    <button
                        onClick={() => setAuthOpen(true)}
                        className="bg-crimson text-white px-12 py-4 text-xs uppercase tracking-[0.2em] hover:bg-black transition-colors"
                    >
                        Sign In to Book
                    </button>
                </div>
            )}

            {isAuthenticated && <BookingSection />}
            <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
        </div>
    );
}
