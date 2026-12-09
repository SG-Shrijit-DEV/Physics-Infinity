import type { MetadataRoute } from "next";

// Required for `output: "export"` — both files are generated at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/fpm/schedule", "/dashboard", "/practice/run"],
      },
    ],
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || "https://sg-shrijit-dev.github.io/Physics-Infinity"}/sitemap.xml`,
  };
}
