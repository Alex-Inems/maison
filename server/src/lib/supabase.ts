import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import type { Request } from "express";

export function createServiceClient(): SupabaseClient {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key) {
        throw new Error("Missing Supabase environment variables");
    }

    return createClient(url, key);
}

export async function getUserFromRequest(req: Request): Promise<User | null> {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!token) return null;

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !anonKey) return null;

    const supabase = createClient(url, anonKey);
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) return null;
    return user;
}

export function userClient(token: string): SupabaseClient {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anonKey) throw new Error("Missing Supabase config");

    return createClient(url, anonKey, {
        global: { headers: { Authorization: `Bearer ${token}` } },
    });
}
