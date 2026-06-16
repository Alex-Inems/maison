import { Shield } from "lucide-react";

const POLICIES = [
    { table: "profiles", name: "Users can read own profile", operation: "SELECT", rule: "auth.uid() = id" },
    { table: "profiles", name: "Admins can read all profiles", operation: "SELECT", rule: "is_admin()" },
    { table: "profiles", name: "Admins can update profiles", operation: "UPDATE", rule: "is_admin()" },
    { table: "profiles", name: "Users can update own profile name", operation: "UPDATE", rule: "auth.uid() = id" },
    { table: "bookings", name: "Users can read own bookings", operation: "SELECT", rule: "auth.uid() = user_id" },
    { table: "bookings", name: "Users can create own bookings", operation: "INSERT", rule: "auth.uid() = user_id" },
    { table: "bookings", name: "Admins can read all bookings", operation: "SELECT", rule: "is_admin()" },
    { table: "bookings", name: "Admins can update bookings", operation: "UPDATE", rule: "is_admin()" },
    { table: "bookings", name: "Admins can delete bookings", operation: "DELETE", rule: "is_admin()" },
];

export default function AuthPoliciesPage() {
    return (
        <div>
            <h1 className="text-3xl font-didot italic text-gray-900 mb-2">Row Level Security</h1>
            <p className="text-sm text-gray-400 mb-8">Active policies protecting your data.</p>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-stone-50 border-b border-gray-200">
                            <th className="text-left px-6 py-3 text-xs uppercase tracking-widest text-gray-500 font-bold">Table</th>
                            <th className="text-left px-6 py-3 text-xs uppercase tracking-widest text-gray-500 font-bold">Policy</th>
                            <th className="text-left px-6 py-3 text-xs uppercase tracking-widest text-gray-500 font-bold">Operation</th>
                            <th className="text-left px-6 py-3 text-xs uppercase tracking-widest text-gray-500 font-bold">Rule</th>
                        </tr>
                    </thead>
                    <tbody>
                        {POLICIES.map((p, i) => (
                            <tr key={i} className="border-b border-gray-100 hover:bg-stone-50/50">
                                <td className="px-6 py-3 font-mono text-xs text-gold">{p.table}</td>
                                <td className="px-6 py-3">
                                    <span className="flex items-center gap-2">
                                        <Shield className="w-3 h-3 text-crimson shrink-0" />
                                        {p.name}
                                    </span>
                                </td>
                                <td className="px-6 py-3">
                                    <span className="text-[10px] uppercase tracking-widest font-bold bg-gray-100 px-2 py-1 rounded">{p.operation}</span>
                                </td>
                                <td className="px-6 py-3 font-mono text-xs text-gray-400">{p.rule}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
