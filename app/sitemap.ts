import type { MetadataRoute } from "next";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://maisonrouge.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const routes = [
        "",
        "/collections",
        "/new-season",
        "/editorial",
        "/style-dna",
        "/look-studio",
        "/bookings",
    ];

    return routes.map((path) => ({
        url: `${BASE}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path.includes("style") || path.includes("look") ? 0.9 : 0.7,
    }));
}
