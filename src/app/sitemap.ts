import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://the90th.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      // The /en variant is a client-side locale toggle, not a separate route,
      // so we surface both languages via hreflang alternates on the same URL.
      alternates: {
        languages: {
          ar: BASE_URL,
          en: BASE_URL,
        },
      },
    },
  ];
}
