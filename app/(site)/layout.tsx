import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function SiteLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="font-sans antialiased bg-white text-gray-900">
            <Navigation />
            {children}
            <Footer />
        </div>
    );
}
