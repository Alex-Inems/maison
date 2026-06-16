import { Database } from "lucide-react";

const TABLES = [
    {
        name: "profiles",
        columns: [
            { name: "id", type: "uuid", pk: true, fk: "auth.users(id)" },
            { name: "email", type: "text", pk: false },
            { name: "name", type: "text", pk: false },
            { name: "role", type: "text", pk: false, default: "'client'" },
            { name: "created_at", type: "timestamptz", pk: false, default: "now()" },
        ],
    },
    {
        name: "bookings",
        columns: [
            { name: "id", type: "uuid", pk: true, default: "gen_random_uuid()" },
            { name: "user_id", type: "uuid", pk: false, fk: "profiles(id)" },
            { name: "service_type", type: "text", pk: false },
            { name: "appointment_date", type: "date", pk: false },
            { name: "appointment_time", type: "text", pk: false },
            { name: "status", type: "text", pk: false, default: "'pending'" },
            { name: "notes", type: "text", pk: false },
            { name: "created_at", type: "timestamptz", pk: false, default: "now()" },
        ],
    },
    {
        name: "event_rsvps",
        columns: [
            { name: "id", type: "uuid", pk: true, default: "gen_random_uuid()" },
            { name: "user_id", type: "uuid", pk: false, fk: "profiles(id)" },
            { name: "event_id", type: "text", pk: false },
            { name: "event_title", type: "text", pk: false },
            { name: "event_date", type: "text", pk: false },
            { name: "guests", type: "integer", pk: false, default: "1" },
            { name: "status", type: "text", pk: false, default: "'confirmed'" },
            { name: "notes", type: "text", pk: false },
            { name: "created_at", type: "timestamptz", pk: false, default: "now()" },
        ],
    },
    {
        name: "style_profiles",
        columns: [
            { name: "id", type: "uuid", pk: true, default: "gen_random_uuid()" },
            { name: "user_id", type: "uuid", pk: false, fk: "profiles(id)" },
            { name: "archetype", type: "text", pk: false },
            { name: "archetype_name", type: "text", pk: false },
            { name: "scores", type: "jsonb", pk: false },
            { name: "capsule_ids", type: "text[]", pk: false },
            { name: "created_at", type: "timestamptz", pk: false, default: "now()" },
        ],
    },
    {
        name: "saved_looks",
        columns: [
            { name: "id", type: "uuid", pk: true, default: "gen_random_uuid()" },
            { name: "user_id", type: "uuid", pk: false, fk: "profiles(id)" },
            { name: "name", type: "text", pk: false },
            { name: "occasion", type: "text", pk: false },
            { name: "item_ids", type: "text[]", pk: false },
            { name: "harmony_score", type: "integer", pk: false },
            { name: "created_at", type: "timestamptz", pk: false, default: "now()" },
        ],
    },
];

export default function DatabasePage() {
    return (
        <div>
            <h1 className="text-3xl font-didot italic text-gray-900 mb-2">Database</h1>
            <p className="text-sm text-gray-400 mb-8">Schema overview for your Maison Rouge project.</p>

            <div className="space-y-8">
                {TABLES.map((table) => (
                    <div key={table.name} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 bg-stone-50 flex items-center gap-2">
                            <Database className="w-4 h-4 text-gold" />
                            <span className="font-mono text-sm">public.{table.name}</span>
                        </div>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left px-6 py-2 text-xs uppercase tracking-widest text-gray-400">Column</th>
                                    <th className="text-left px-6 py-2 text-xs uppercase tracking-widest text-gray-400">Type</th>
                                    <th className="text-left px-6 py-2 text-xs uppercase tracking-widest text-gray-400">Default</th>
                                    <th className="text-left px-6 py-2 text-xs uppercase tracking-widest text-gray-400">Constraints</th>
                                </tr>
                            </thead>
                            <tbody>
                                {table.columns.map((col) => (
                                    <tr key={col.name} className="border-b border-gray-50 hover:bg-stone-50/50">
                                        <td className="px-6 py-2 font-mono text-xs">
                                            {col.name}
                                            {col.pk && <span className="ml-2 text-[10px] bg-crimson/10 text-crimson px-1.5 py-0.5 rounded uppercase">PK</span>}
                                        </td>
                                        <td className="px-6 py-2 font-mono text-xs text-gold">{col.type}</td>
                                        <td className="px-6 py-2 font-mono text-xs text-gray-400">{col.default ?? "—"}</td>
                                        <td className="px-6 py-2 font-mono text-xs text-gray-400">
                                            {col.fk ? `FK → ${col.fk}` : "—"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ))}
            </div>
        </div>
    );
}
