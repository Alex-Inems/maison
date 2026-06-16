"use client";

import { useEffect, useState } from "react";
import { Users, Calendar, Shield, Database } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function AdminOverview() {
    const [stats, setStats] = useState({ users: 0, bookings: 0, pending: 0, admins: 0 });

    useEffect(() => {
        const supabase = createClient();
        Promise.all([
            supabase.from("profiles").select("id", { count: "exact", head: true }),
            supabase.from("bookings").select("id", { count: "exact", head: true }),
            supabase.from("bookings").select("id", { count: "exact", head: true }).eq("status", "pending"),
            supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "admin"),
        ]).then(([users, bookings, pending, admins]) => {
            setStats({
                users: users.count ?? 0,
                bookings: bookings.count ?? 0,
                pending: pending.count ?? 0,
                admins: admins.count ?? 0,
            });
        });
    }, []);

    const cards = [
        { label: "Total Users", value: stats.users, icon: Users, href: "/admin/auth/users", color: "text-crimson" },
        { label: "Total Bookings", value: stats.bookings, icon: Calendar, href: "/admin/tables/bookings", color: "text-gold" },
        { label: "Pending Bookings", value: stats.pending, icon: Calendar, href: "/admin/tables/bookings", color: "text-amber-600" },
        { label: "Administrators", value: stats.admins, icon: Shield, href: "/admin/tables/profiles", color: "text-crimson" },
    ];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-didot italic text-gray-900">Project Overview</h1>
                <p className="text-sm text-gray-400 mt-2">Maison Rouge Studio Console — manage users, bookings, and data.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {cards.map((card) => (
                    <Link key={card.label} href={card.href} className="bg-white border border-gray-200 rounded-lg p-6 hover:border-crimson/30 hover:shadow-md transition-all group">
                        <div className="flex items-center justify-between mb-4">
                            <card.icon className={`w-5 h-5 ${card.color}`} />
                            <span className="text-3xl font-didot italic text-gray-900">{card.value}</span>
                        </div>
                        <p className="text-xs uppercase tracking-widest text-gray-400 group-hover:text-crimson transition-colors">{card.label}</p>
                    </Link>
                ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h2 className="text-lg font-didot italic mb-4 flex items-center gap-2">
                        <Database className="w-4 h-4 text-gold" /> Quick Actions
                    </h2>
                    <div className="space-y-2">
                        {[
                            { label: "View all bookings", href: "/admin/tables/bookings" },
                            { label: "Manage user profiles", href: "/admin/tables/profiles" },
                            { label: "Review auth policies", href: "/admin/auth/policies" },
                            { label: "Database schema", href: "/admin/database" },
                        ].map((a) => (
                            <Link key={a.href} href={a.href} className="block px-4 py-3 text-sm text-gray-600 hover:bg-stone-50 hover:text-crimson rounded transition-colors border border-transparent hover:border-gray-100">
                                {a.label} &rarr;
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h2 className="text-lg font-didot italic mb-4">Getting Started</h2>
                    <ol className="space-y-3 text-sm text-gray-500 list-decimal list-inside">
                        <li>Run <code className="bg-stone-100 px-1.5 py-0.5 rounded text-xs">supabase/schema.sql</code> in your Supabase SQL editor</li>
                        <li>Enable Google provider in Supabase Auth settings</li>
                        <li>Promote your account: <code className="bg-stone-100 px-1.5 py-0.5 rounded text-xs">update profiles set role = &apos;admin&apos;</code></li>
                        <li>Clients can book appointments from the Bookings page</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}
