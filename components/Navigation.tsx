"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Search, Heart, User } from "lucide-react";
import AuthModal from "./AuthModal";
import { useAuth } from "./AuthContext";

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const { user, signOut, loading, isAdmin } = useAuth();
    const pathname = usePathname();

    const isLightHero = pathname === "/" || pathname === "/new-season";
    const textOnHero = !scrolled && isLightHero ? "text-white" : "text-gray-900";
    const mutedOnHero = !scrolled && isLightHero ? "text-white/80 hover:text-white" : "text-gray-500 hover:text-crimson";

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setMobileMenu(false);
    }, [pathname]);

    return (
        <>
            <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? "bg-white/95 backdrop-blur-xl border-b border-gold/20 shadow-sm" : "bg-transparent"}`}>
                <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6">
                    {/* Mobile: 3-column grid prevents logo/icon overlap */}
                    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 lg:hidden">
                        <button onClick={() => setMobileMenu(!mobileMenu)} className="p-1" aria-label="Toggle menu">
                            {mobileMenu ? <X className={`w-5 h-5 ${textOnHero}`} /> : <Menu className={`w-5 h-5 ${textOnHero}`} />}
                        </button>

                        <Link href="/" className="text-center justify-self-center min-w-0">
                            <div className="text-sm sm:text-base font-light tracking-[0.2em] sm:tracking-[0.25em] text-crimson truncate">
                                MAISON ROUGE
                            </div>
                        </Link>

                        <div className="flex items-center justify-end gap-2 sm:gap-3">
                            {!loading && (
                                user ? (
                                    <button onClick={() => signOut()} aria-label="Log out" className={`p-1 ${textOnHero}`}>
                                        <User className="w-5 h-5" />
                                    </button>
                                ) : (
                                    <button onClick={() => setAuthOpen(true)} aria-label="Account" className={`p-1 ${textOnHero}`}>
                                        <User className="w-5 h-5" />
                                    </button>
                                )
                            )}
                            <button aria-label="Shopping Bag" className={`p-1 ${textOnHero}`}>
                                <ShoppingBag className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Desktop */}
                    <div className="hidden lg:flex items-center justify-between relative">
                        <div className="flex items-center gap-10 text-sm tracking-widest">
                            {["Collections", "New Season", "Editorial", "Style DNA", "Look Studio", "Book"].map((item) => {
                                const href =
                                    item === "Book" ? "/bookings"
                                    : item === "Style DNA" ? "/style-dna"
                                    : item === "Look Studio" ? "/look-studio"
                                    : `/${item.toLowerCase().replace(" ", "-")}`;
                                const isActive = pathname === href;
                                return (
                                    <Link
                                        key={item}
                                        href={href}
                                        className={`${isActive ? "text-crimson font-bold" : textOnHero} hover:text-crimson transition-colors duration-300 uppercase`}
                                    >
                                        {item}
                                    </Link>
                                );
                            })}
                        </div>

                        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
                            <div className="text-2xl font-light tracking-[0.3em] text-crimson">MAISON ROUGE</div>
                        </Link>

                        <div className="flex items-center gap-6 xl:gap-8">
                            <button aria-label="Search" className={`${textOnHero} hover:text-crimson transition-colors duration-300`}>
                                <Search className="w-5 h-5" />
                            </button>
                            <button aria-label="Wishlist" className={`${textOnHero} hover:text-crimson transition-colors duration-300`}>
                                <Heart className="w-5 h-5" />
                            </button>
                            {loading ? null : user ? (
                                <div className="flex items-center gap-4">
                                    {isAdmin && (
                                        <Link href="/admin" className={`text-xs uppercase tracking-widest text-gold hover:text-crimson transition-colors`}>
                                            Studio
                                        </Link>
                                    )}
                                    <span className={`text-sm tracking-widest uppercase hidden xl:inline ${textOnHero}`}>{user.name}</span>
                                    <button onClick={() => signOut()} className={`text-xs uppercase tracking-widest ${mutedOnHero} transition-colors`}>
                                        Log Out
                                    </button>
                                </div>
                            ) : (
                                <button onClick={() => setAuthOpen(true)} aria-label="Account" className={`${textOnHero} hover:text-crimson transition-colors duration-300`}>
                                    <User className="w-5 h-5" />
                                </button>
                            )}
                            <button aria-label="Shopping Bag" className={`${textOnHero} hover:text-crimson transition-colors duration-300`}>
                                <ShoppingBag className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {mobileMenu && (
                    <div className="lg:hidden bg-white border-t border-gold/20 max-h-[70vh] overflow-y-auto">
                        <div className="px-4 sm:px-6 py-6 space-y-4">
                            {["Collections", "New Season", "Editorial", "Style DNA", "Look Studio", "Book"].map((item) => (
                                <Link
                                    key={item}
                                    href={
                                        item === "Book" ? "/bookings"
                                        : item === "Style DNA" ? "/style-dna"
                                        : item === "Look Studio" ? "/look-studio"
                                        : `/${item.toLowerCase().replace(" ", "-")}`
                                    }
                                    className="block text-gray-900 hover:text-crimson transition-colors text-sm tracking-widest uppercase"
                                >
                                    {item}
                                </Link>
                            ))}
                            {isAdmin && (
                                <Link href="/admin" className="block text-gold hover:text-crimson transition-colors text-sm tracking-widest uppercase">
                                    Studio Console
                                </Link>
                            )}
                            <button
                                onClick={() => { setAuthOpen(true); setMobileMenu(false); }}
                                className="block text-gray-900 hover:text-crimson transition-colors text-sm tracking-widest uppercase w-full text-left"
                            >
                                {user ? `Account (${user.name})` : "Account"}
                            </button>
                            {user && (
                                <button onClick={() => signOut()} className="block text-gray-500 hover:text-crimson transition-colors text-sm tracking-widest uppercase w-full text-left">
                                    Log Out
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </nav>
            <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} source="navigation" />
        </>
    );
};

export default Navigation;
