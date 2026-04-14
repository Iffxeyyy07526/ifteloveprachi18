import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/payment", "/api", "/reset-password"],
    },
    sitemap: "https://thecapitalguru.net/sitemap.xml",
  };
}
