import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/mercados`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/termos`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/privacidade`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/transparencia`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/denunciar`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/excluir-conta`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
