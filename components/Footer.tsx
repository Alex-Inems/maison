"use client";

const Footer = () => (
    <footer className="bg-gray-900 text-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 lg:gap-16 mb-12 sm:mb-16 lg:mb-20">
                <div>
                    <div className="text-xl font-light tracking-[0.3em] text-crimson mb-8">
                        MAISON ROUGE
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed font-light">
                        Where timeless elegance meets contemporary vision
                    </p>
                </div>

                <div>
                    <h3 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">Collections</h3>
                    <ul className="space-y-4 text-sm">
                        {["Ready-to-Wear", "Haute Couture", "Accessories", "Archive"].map((item) => (
                            <li key={item}>
                                <a href="#" className="text-white/60 hover:text-crimson transition-colors font-light">{item}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">Service</h3>
                    <ul className="space-y-4 text-sm">
                        {["Contact", "Boutique Locator", "Private Appointments", "Care Guide"].map((item) => (
                            <li key={item}>
                                <a href="#" className="text-white/60 hover:text-crimson transition-colors font-light">{item}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">Maison</h3>
                    <ul className="space-y-4 text-sm">
                        {["Our Story", "Craftsmanship", "Sustainability", "Careers"].map((item) => (
                            <li key={item}>
                                <a href="#" className="text-white/60 hover:text-crimson transition-colors font-light">{item}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-white/40 text-sm font-light">© 2025 Maison Rouge. All rights reserved.</p>
                <div className="flex gap-8 text-sm">
                    <a href="#" className="text-white/40 hover:text-crimson transition-colors font-light">Privacy</a>
                    <a href="#" className="text-white/40 hover:text-crimson transition-colors font-light">Terms</a>
                    <a href="#" className="text-white/40 hover:text-crimson transition-colors font-light">Legal</a>
                </div>
            </div>
        </div>
    </footer>
);

export default Footer;
