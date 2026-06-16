"use client";

import { useState } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { Menu } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <AdminGuard>
            <div className="flex min-h-screen bg-dashboard-bg">
                {sidebarOpen && (
                    <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
                )}
                <div className={`fixed lg:static inset-y-0 left-0 z-50 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
                    <AdminSidebar onNavigate={() => setSidebarOpen(false)} />
                </div>
                <main className="flex-1 min-w-0 overflow-auto">
                    <div className="lg:hidden sticky top-0 z-30 bg-dashboard-bg border-b border-gray-200 px-4 py-3 flex items-center gap-3">
                        <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-600 hover:text-crimson" aria-label="Open menu">
                            <Menu className="w-5 h-5" />
                        </button>
                        <span className="text-sm tracking-[0.2em] text-crimson uppercase">Studio Console</span>
                    </div>
                    <div className="p-4 sm:p-6 lg:p-8">{children}</div>
                </main>
            </div>
        </AdminGuard>
    );
}
