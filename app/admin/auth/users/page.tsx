"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/lib/types/database";
import { Shield, User } from "lucide-react";

export default function AuthUsersPage() {
    const [users, setUsers] = useState<Profile[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const supabase = createClient();
        supabase
            .from("profiles")
            .select("*")
            .order("created_at", { ascending: false })
            .then(({ data }) => {
                setUsers(data ?? []);
                setLoading(false);
            });
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-didot italic text-gray-900 mb-2">Authentication</h1>
            <p className="text-sm text-gray-400 mb-8">Manage registered users and their roles.</p>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-stone-50">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500">Users ({users.length})</h2>
                </div>

                {loading ? (
                    <p className="p-8 text-gray-400 text-sm">Loading users...</p>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {users.map((u) => (
                            <div key={u.id} className="px-6 py-4 flex items-center justify-between hover:bg-stone-50/50">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${u.role === "admin" ? "bg-crimson/10" : "bg-gray-100"}`}>
                                        {u.role === "admin" ? <Shield className="w-4 h-4 text-crimson" /> : <User className="w-4 h-4 text-gray-400" />}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{u.name ?? "—"}</p>
                                        <p className="text-sm text-gray-400">{u.email}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded ${u.role === "admin" ? "bg-crimson/10 text-crimson" : "bg-gray-100 text-gray-500"}`}>
                                        {u.role}
                                    </span>
                                    <p className="text-xs text-gray-300 mt-1">{new Date(u.created_at).toLocaleDateString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
