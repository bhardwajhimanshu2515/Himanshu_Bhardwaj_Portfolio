import { siteUrl } from "./site-data";
import { getPosts } from "./blog-data";

const at = p => `${siteUrl}${p}`;

export default function sitemap() {
  const posts = getPosts();
  const newest = posts[0]?.updated || posts[0]?.date || "2026-12-06";
  return [
    { url: at("/"), lastModified: newest, priority: 1, images: [at("/portfolio-share-v2.jpg"), at("/himanshu-portrait.jpg")] },
    { url: at("/mcp-server-development"), lastModified: "2026-12-05", priority: 0.9 },
    { url: at("/npm-package-development"), lastModified: "2026-12-05", priority: 0.9 },
    { url: at("/projects/postline"), lastModified: "2026-12-05", priority: 0.8 },
    { url: at("/projects/tokencharts"), lastModified: "2026-12-05", priority: 0.8 },
    { url: at("/projects/react-gauge-chart"), lastModified: "2026-12-05", priority: 0.8 },
    { url: at("/blog"), lastModified: newest, changeFrequency: "daily", priority: 0.8 },
    ...posts.map(p => ({
      url: at(`/blog/${p.slug}`),
      lastModified: p.updated || p.date,
      priority: 0.7,
      images: [p.cover, ...(p.sections || []).map(s => s.image)].filter(Boolean).map(i => at(i.src)),
    })),
  ];
}
