"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useAuth } from "./AuthContext";
import { AnalyticsEvents, track } from "@/lib/analytics";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    source?: string;
}

export default function AuthModal({ isOpen, onClose, source = "navigation" }: AuthModalProps) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const { signIn, signUp, signInWithGoogle } = useAuth();

    useEffect(() => {
        if (isOpen) {
            track(AnalyticsEvents.AUTH_MODAL_OPENED, { source });
        }
    }, [isOpen, source]);

    if (!isOpen) return null;

    const resetForm = () => {
        setEmail("");
        setPassword("");
        setName("");
        setError(null);
        setMessage(null);
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setMessage(null);
        setSubmitting(true);

        try {
            if (isLogin) {
                track(AnalyticsEvents.LOGIN_STARTED, { method: "email", source });
                const { error: signInError } = await signIn(email, password);
                if (signInError) {
                    track(AnalyticsEvents.LOGIN_FAILED, { method: "email", error_code: signInError });
                    setError(signInError);
                    return;
                }
                track(AnalyticsEvents.LOGIN, { method: "email", source });
                handleClose();
            } else {
                track(AnalyticsEvents.SIGN_UP_STARTED, { method: "email", source });
                const { error: signUpError, needsConfirmation } = await signUp(email, password, name);
                if (signUpError) {
                    track(AnalyticsEvents.SIGN_UP_FAILED, { method: "email", error_code: signUpError });
                    setError(signUpError);
                    return;
                }
                if (needsConfirmation) {
                    setMessage("Check your email to confirm your account before signing in.");
                    setIsLogin(true);
                    setPassword("");
                    return;
                }
                track(AnalyticsEvents.SIGN_UP, { method: "email", source });
                handleClose();
            }
        } finally {
            setSubmitting(false);
        }
    };

    const handleGoogle = async () => {
        setError(null);
        setSubmitting(true);
        const intent = isLogin ? "login" : "signup";
        track(AnalyticsEvents.AUTH_METHOD_SELECTED, { method: "google", intent });
        if (isLogin) {
            track(AnalyticsEvents.LOGIN_STARTED, { method: "google", source });
        } else {
            track(AnalyticsEvents.SIGN_UP_STARTED, { method: "google", source });
        }
        const { error: googleError } = await signInWithGoogle();
        if (googleError) {
            track(isLogin ? AnalyticsEvents.LOGIN_FAILED : AnalyticsEvents.SIGN_UP_FAILED, {
                method: "google",
                error_code: googleError,
            });
            setError(googleError);
        } else {
            sessionStorage.setItem("pending_auth_event", isLogin ? "login:google" : "signup:google");
        }
        setSubmitting(false);
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError(null);
        setMessage(null);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={handleClose} />

            <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white animate-in fade-in zoom-in duration-300">
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/10 hover:bg-black/5 transition-colors"
                >
                    <X className="w-5 h-5 text-black" />
                </button>

                <div className="bg-white p-6 sm:p-10 lg:p-12 text-center">
                    <div className="text-3xl font-light tracking-[0.2em] text-crimson mb-2">MAISON ROUGE</div>
                    <p className="text-gray-500 text-sm tracking-widest uppercase mb-8">
                        {isLogin ? "Welcome Back" : "Join the Maison"}
                    </p>

                    {error && <p className="mb-6 text-sm text-crimson bg-red-50 px-4 py-3">{error}</p>}
                    {message && <p className="mb-6 text-sm text-gray-700 bg-stone-50 px-4 py-3">{message}</p>}

                    <button
                        type="button"
                        onClick={handleGoogle}
                        disabled={submitting}
                        className="w-full border border-gray-200 py-4 mb-6 flex items-center justify-center gap-3 hover:border-crimson hover:bg-stone-50 transition-colors disabled:opacity-60"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        <span className="text-xs uppercase tracking-[0.2em] font-medium">Continue with Google</span>
                    </button>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex-1 h-px bg-gray-200" />
                        <span className="text-xs text-gray-400 uppercase tracking-widest">or</span>
                        <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {!isLogin && (
                            <div className="relative group">
                                <input
                                    type="text"
                                    className="w-full border-b border-gray-300 py-3 bg-transparent text-gray-900 focus:outline-none focus:border-crimson transition-colors placeholder-transparent peer"
                                    id="name"
                                    placeholder="Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required={!isLogin}
                                    disabled={submitting}
                                />
                                <label htmlFor="name" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-crimson peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-[&:not(:placeholder-shown)]:-top-2 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-crimson">
                                    Full Name
                                </label>
                            </div>
                        )}

                        <div className="relative group">
                            <input
                                type="email"
                                className="w-full border-b border-gray-300 py-3 bg-transparent text-gray-900 focus:outline-none focus:border-crimson transition-colors placeholder-transparent peer"
                                id="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={submitting}
                            />
                            <label htmlFor="email" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-crimson peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-[&:not(:placeholder-shown)]:-top-2 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-crimson">
                                Email Address
                            </label>
                        </div>

                        <div className="relative group">
                            <input
                                type="password"
                                className="w-full border-b border-gray-300 py-3 bg-transparent text-gray-900 focus:outline-none focus:border-crimson transition-colors placeholder-transparent peer"
                                id="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                                disabled={submitting}
                            />
                            <label htmlFor="password" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-crimson peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-[&:not(:placeholder-shown)]:-top-2 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-crimson">
                                Password
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-crimson text-white py-4 hover:bg-black transition-colors uppercase tracking-[0.2em] text-xs font-medium mt-8 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {submitting ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <button
                            type="button"
                            onClick={toggleMode}
                            disabled={submitting}
                            className="text-gray-500 hover:text-crimson transition-colors text-sm border-b border-transparent hover:border-crimson pb-0.5 disabled:opacity-60"
                        >
                            {isLogin ? "Create an account" : "Already have an account?"}
                        </button>
                    </div>
                </div>

                <div className="h-1 w-full bg-linear-to-r from-crimson via-gold to-crimson" />
            </div>
        </div>
    );
}
