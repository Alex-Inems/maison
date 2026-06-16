import { type SupabaseClient, type User } from "@supabase/supabase-js";
import type { Request } from "express";
export declare function createServiceClient(): SupabaseClient;
export declare function getUserFromRequest(req: Request): Promise<User | null>;
export declare function userClient(token: string): SupabaseClient;
