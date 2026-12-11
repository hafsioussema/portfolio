import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${site.url}/en`, fr: `${site.url}/fr` };
  return [
    { url: `${site.url}/en`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${site.url}/fr`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
  ];
}
