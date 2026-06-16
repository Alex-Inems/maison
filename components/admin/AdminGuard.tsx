"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthContext";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
    const { user, loading, isAdmin } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && (!user || !isAdmin)) {
            router.replace("/");
        }
    }, [user, loading, isAdmin, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-dashboard-bg flex items-center justify-center">
                <div className="text-gold text-sm tracking-[0.3em] uppercase animate-pulse">Loading Studio...</div>
            </div>
        );
    }

    if (!user || !isAdmin) return null;

    return <>{children}</>;
}
