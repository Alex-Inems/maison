"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createServiceClient = createServiceClient;
exports.getUserFromRequest = getUserFromRequest;
exports.userClient = userClient;
const supabase_js_1 = require("@supabase/supabase-js");
function createServiceClient() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
        throw new Error("Missing Supabase environment variables");
    }
    return (0, supabase_js_1.createClient)(url, key);
}
async function getUserFromRequest(req) {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!token)
        return null;
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anonKey)
        return null;
    const supabase = (0, supabase_js_1.createClient)(url, anonKey);
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user)
        return null;
    return user;
}
function userClient(token) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anonKey)
        throw new Error("Missing Supabase config");
    return (0, supabase_js_1.createClient)(url, anonKey, {
        global: { headers: { Authorization: `Bearer ${token}` } },
    });
}
