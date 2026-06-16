import Link from "next/link";
import { ADMIN_TABLES } from "@/lib/types/database";
import { Table2 } from "lucide-react";

export default function TablesIndex() {
    return (
        <div>
            <h1 className="text-3xl font-didot italic text-gray-900 mb-2">Table Editor</h1>
            <p className="text-sm text-gray-400 mb-8">Browse and edit your database tables.</p>

            <div className="grid md:grid-cols-2 gap-4">
                {ADMIN_TABLES.map((table) => (
                    <Link
                        key={table.name}
                        href={`/admin/tables/${table.name}`}
                        className="bg-white border border-gray-200 rounded-lg p-6 hover:border-crimson/30 hover:shadow-md transition-all group"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <Table2 className="w-5 h-5 text-gold group-hover:text-crimson transition-colors" />
                            <span className="font-didot italic text-xl">{table.label}</span>
                        </div>
                        <p className="text-sm text-gray-400">{table.description}</p>
                        <p className="text-xs text-gray-300 mt-2 font-mono">public.{table.name}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
