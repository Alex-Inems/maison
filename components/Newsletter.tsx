"use client";

import { useState } from "react";
import { AnalyticsEvents, track } from "@/lib/analytics";

const Newsletter = () => {
    const [email, setEmail] = useState("");

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        track(AnalyticsEvents.NEWSLETTER_SUBSCRIBE, { location: "homepage_footer" });
    };

    return (
        <section className="py-20 sm:py-28 lg:py-32 bg-crimson">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight mb-4 sm:mb-6">
                    Join Our Circle
                </h2>
                <p className="text-xl text-white/80 font-light mb-12 tracking-wide">
                    Receive exclusive previews and invitations to private events
                </p>

                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email address"
                        required
                        className="flex-1 bg-transparent border border-white/30 px-8 py-5 text-white placeholder-white/50 focus:outline-none focus:border-gold transition-colors"
                    />
                    <button type="submit" className="bg-gold text-black px-12 py-5 hover:bg-white transition-colors duration-300">
                        <span className="text-sm tracking-[0.2em] uppercase font-medium">Subscribe</span>
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
