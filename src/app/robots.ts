import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/fpm/schedule", "/dashboard", "/practice/run"],
      },
    ],
    sitemap: "https://physicsinfinity.app/sitemap.xml",
  };
}
