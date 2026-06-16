"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Table2,
    Users,
    Shield,
    Database,
    ChevronDown,
    ArrowLeft,
    LogOut,
} from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { ADMIN_TABLES } from "@/lib/types/database";

const NAV = [
    { label: "Project Overview", href: "/admin", icon: LayoutDashboard },
    {
        label: "Table Editor",
        icon: Table2,
        children: ADMIN_TABLES.map((t) => ({
            label: t.label,
            href: `/admin/tables/${t.name}`,
        })),
    },
    {
        label: "Authentication",
        icon: Users,
        children: [
            { label: "Users", href: "/admin/auth/users" },
            { label: "Policies", href: "/admin/auth/policies" },
        ],
    },
    { label: "Database", href: "/admin/database", icon: Database },
];

export default function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname();
    const { user, signOut } = useAuth();

    return (
        <aside className="w-64 min-h-screen bg-dashboard-sidebar border-r border-dashboard-border flex flex-col shrink-0">
            <div className="p-5 border-b border-dashboard-border">
                <Link href="/admin" className="block">
                    <div className="text-lg font-light tracking-[0.25em] text-crimson">MAISON ROUGE</div>
                    <div className="text-[10px] text-dashboard-muted uppercase tracking-[0.3em] mt-1">Studio Console</div>
                </Link>
            </div>

            <div className="px-4 py-3 border-b border-dashboard-border">
                <div className="flex items-center gap-2 text-xs text-dashboard-muted">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="truncate">jzysnsiulrasgzkwlvsk</span>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                {NAV.map((item) => {
                    if (item.children) {
                        const isOpen = item.children.some((c) => pathname === c.href);
                        return (
                            <div key={item.label}>
                                <div className="flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-widest text-dashboard-muted font-bold">
                                    {item.icon && <item.icon className="w-4 h-4" />}
                                    {item.label}
                                    <ChevronDown className={`w-3 h-3 ml-auto transition-transform ${isOpen ? "rotate-180" : ""}`} />
                                </div>
                                <div className="ml-4 space-y-0.5">
                                    {item.children.map((child) => (
                                        <Link
                                            key={child.href}
                                            href={child.href}
                                            onClick={onNavigate}
                                            className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                                                pathname === child.href
                                                    ? "bg-crimson/15 text-crimson border-l-2 border-crimson"
                                                    : "text-dashboard-text hover:bg-dashboard-hover hover:text-white"
                                            }`}
                                        >
                                            {child.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        );
                    }

                    const Icon = item.icon!;
                    const active = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href!}
                            onClick={onNavigate}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                                active
                                    ? "bg-crimson/15 text-crimson"
                                    : "text-dashboard-text hover:bg-dashboard-hover hover:text-white"
                            }`}
                        >
                            <Icon className="w-4 h-4" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-dashboard-border space-y-2">
                <div className="px-3 py-2 text-xs text-dashboard-muted truncate">{user?.email}</div>
                <Link
                    href="/"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-dashboard-text hover:text-gold transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Site
                </Link>
                <button
                    onClick={() => signOut()}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-dashboard-muted hover:text-crimson transition-colors w-full"
                >
                    <LogOut className="w-4 h-4" /> Sign Out
                </button>
            </div>
        </aside>
    );
}
