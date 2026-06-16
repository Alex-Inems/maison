import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { AuthProvider } from "@/components/AuthContext";
import { GoogleTagManagerHead, GoogleTagManagerBody } from "@/components/analytics/GoogleTagManager";
import AnalyticsProvider from "@/components/analytics/AnalyticsProvider";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Maison Rouge",
    description: "Luxury fashion house",
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://maisonrouge.com"),
    verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <GoogleTagManagerHead />
                <GoogleTagManagerBody />
                <AuthProvider>
                    <Suspense fallback={null}>
                        <AnalyticsProvider>{children}</AnalyticsProvider>
                    </Suspense>
                </AuthProvider>
            </body>
        </html>
    );
}
