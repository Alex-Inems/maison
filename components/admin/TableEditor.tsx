"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, RefreshCw, Trash2, Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface Column {
    key: string;
    label: string;
    editable?: boolean;
    type?: "text" | "select";
    options?: string[];
}

interface TableEditorProps {
    table: string;
    columns: Column[];
    title: string;
}

export default function TableEditor({ table, columns, title }: TableEditorProps) {
    const [rows, setRows] = useState<Record<string, unknown>[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editRow, setEditRow] = useState<Record<string, unknown>>({});

    const fetchRows = useCallback(async () => {
        setLoading(true);
        const supabase = createClient();
        const { data } = await supabase.from(table).select("*").order("created_at", { ascending: false });
        setRows(data ?? []);
        setLoading(false);
    }, [table]);

    useEffect(() => {
        fetchRows();
    }, [fetchRows]);
    const filtered = rows.filter((row) =>
        Object.values(row).some((v) =>
            String(v ?? "").toLowerCase().includes(search.toLowerCase())
        )
    );

    const startEdit = (row: Record<string, unknown>) => {
        setEditingId(row.id as string);
        setEditRow({ ...row });
    };

    const saveEdit = async () => {
        if (!editingId) return;
        const supabase = createClient();
        const updates = { ...editRow };
        delete updates.id;
        delete updates.created_at;
        await supabase.from(table).update(updates).eq("id", editingId);
        setEditingId(null);
        fetchRows();
    };

    const deleteRow = async (id: string) => {
        if (!confirm("Delete this row?")) return;
        const supabase = createClient();
        await supabase.from(table).delete().eq("id", id);
        fetchRows();
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-didot italic text-gray-900">{title}</h1>
                    <p className="text-sm text-gray-400 mt-1">public.{table}</p>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={fetchRows} className="p-2 border border-gray-200 rounded hover:border-crimson transition-colors" title="Refresh">
                        <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search rows..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-crimson"
                    />
                </div>
                <span className="text-xs text-gray-400">{filtered.length} rows</span>
            </div>

            <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-stone-50 border-b border-gray-200">
                                {columns.map((col) => (
                                    <th key={col.key} className="text-left px-4 py-3 text-xs uppercase tracking-widest text-gray-500 font-bold whitespace-nowrap">
                                        {col.label}
                                    </th>
                                ))}
                                <th className="px-4 py-3 text-xs uppercase tracking-widest text-gray-500 font-bold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={columns.length + 1} className="px-4 py-8 text-center text-gray-400">Loading...</td></tr>
                            ) : filtered.length === 0 ? (
                                <tr><td colSpan={columns.length + 1} className="px-4 py-8 text-center text-gray-400">No rows found</td></tr>
                            ) : (
                                filtered.map((row) => (
                                    <tr key={row.id as string} className="border-b border-gray-100 hover:bg-stone-50/50">
                                        {columns.map((col) => (
                                            <td key={col.key} className="px-4 py-3 whitespace-nowrap max-w-[200px] truncate">
                                                {editingId === row.id && col.editable ? (
                                                    col.type === "select" && col.options ? (
                                                        <select
                                                            value={String(editRow[col.key] ?? "")}
                                                            onChange={(e) => setEditRow({ ...editRow, [col.key]: e.target.value })}
                                                            className="border border-gray-200 rounded px-2 py-1 text-sm w-full"
                                                        >
                                                            {col.options.map((o) => (
                                                                <option key={o} value={o}>{o}</option>
                                                            ))}
                                                        </select>
                                                    ) : (
                                                        <input
                                                            value={String(editRow[col.key] ?? "")}
                                                            onChange={(e) => setEditRow({ ...editRow, [col.key]: e.target.value })}
                                                            className="border border-gray-200 rounded px-2 py-1 text-sm w-full"
                                                        />
                                                    )
                                                ) : (
                                                    <span className={col.key === "role" && row[col.key] === "admin" ? "text-crimson font-bold" : ""}>
                                                        {String(row[col.key] ?? "—")}
                                                    </span>
                                                )}
                                            </td>
                                        ))}
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                {editingId === row.id ? (
                                                    <button onClick={saveEdit} className="p-1.5 text-green-600 hover:bg-green-50 rounded" title="Save">
                                                        <Save className="w-4 h-4" />
                                                    </button>
                                                ) : (
                                                    <button onClick={() => startEdit(row)} className="p-1.5 text-gray-400 hover:text-crimson rounded text-xs uppercase tracking-wider">
                                                        Edit
                                                    </button>
                                                )}
                                                <button onClick={() => deleteRow(row.id as string)} className="p-1.5 text-gray-400 hover:text-crimson rounded">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
