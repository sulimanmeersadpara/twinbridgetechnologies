import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { services } from "@/data/services";
import { industries } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const url = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

  const pages: MetadataRoute.Sitemap = [
    { url: url("/"), lastModified, changeFrequency: "monthly", priority: 1 },
  ];
  const inner: MetadataRoute.Sitemap = [
    { url: url("/services"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: url("/contact"), lastModified, changeFrequency: "yearly", priority: 0.9 },
    { url: url("/about"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/industries"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/why-us"), lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
  const serviceAnchors: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${url("/services")}#${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const industryAnchors: MetadataRoute.Sitemap = industries.map((industry) => ({
    url: `${url("/industries")}#${industry.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));
  const legal: MetadataRoute.Sitemap = [
    { url: url("/privacy-policy"), lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: url("/terms-and-conditions"), lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];

  return [...pages, ...inner, ...serviceAnchors, ...industryAnchors, ...legal];
}
