"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import type { UserRole } from "@/lib/types/database";
import { AnalyticsEvents, track, resetUser } from "@/lib/analytics";

export interface User {
    id: string;
    email: string;
    name?: string;
    role: UserRole;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    signIn: (email: string, password: string) => Promise<{ error: string | null }>;
    signUp: (email: string, password: string, name: string) => Promise<{ error: string | null; needsConfirmation: boolean }>;
    signInWithGoogle: () => Promise<{ error: string | null }>;
    signOut: () => Promise<void>;
    isAuthenticated: boolean;
    isAdmin: boolean;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function fetchProfile(supabase: ReturnType<typeof createClient>, userId: string): Promise<UserRole> {
    const { data } = await supabase
        .from("profiles")
        .select("role, name, email")
        .eq("id", userId)
        .single();

    return (data?.role as UserRole) ?? "client";
}

function mapUser(supabaseUser: SupabaseUser | null, role: UserRole = "client"): User | null {
    if (!supabaseUser) return null;

    return {
        id: supabaseUser.id,
        email: supabaseUser.email ?? "",
        name:
            supabaseUser.user_metadata?.name ??
            supabaseUser.user_metadata?.full_name ??
            supabaseUser.email?.split("@")[0],
        role,
    };
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    const loadUser = useCallback(async (sbUser: SupabaseUser | null) => {
        if (!sbUser) {
            setUser(null);
            setLoading(false);
            return;
        }

        const supabase = createClient();
        const role = await fetchProfile(supabase, sbUser.id);
        setUser(mapUser(sbUser, role));
        setLoading(false);
    }, []);

    const refreshProfile = useCallback(async () => {
        const supabase = createClient();
        const { data: { user: sbUser } } = await supabase.auth.getUser();
        await loadUser(sbUser);
    }, [loadUser]);

    useEffect(() => {
        const supabase = createClient();

        supabase.auth.getUser().then(({ data: { user: sbUser } }) => {
            loadUser(sbUser);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            loadUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, [loadUser]);

    const signIn = async (email: string, password: string) => {
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        return { error: error?.message ?? null };
    };

    const signUp = async (email: string, password: string, name: string) => {
        const supabase = createClient();
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { name },
                emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
        });

        return {
            error: error?.message ?? null,
            needsConfirmation: !error && !data.session,
        };
    };

    const signInWithGoogle = async () => {
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
        return { error: error?.message ?? null };
    };

    const signOut = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        track(AnalyticsEvents.LOGOUT, {});
        resetUser();
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                signIn,
                signUp,
                signInWithGoogle,
                signOut,
                isAuthenticated: !!user,
                isAdmin: user?.role === "admin",
                refreshProfile,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
