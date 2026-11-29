import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://shecanreach.example";
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/support`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/navigator`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/report`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
