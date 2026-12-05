// Server-only helpers for the blog. Posts live in content/blog/<date>-<slug>.json.
import fs from "node:fs";
import path from "node:path";
import carousels from "../public/carousels/log.json";
import linkedinByDate from "../content/blog/linkedin.json";

// LinkedIn post for an article or carousel: the article's own field first, then the date map.
export const linkedinFor = item => item.linkedin || linkedinByDate[item.date] || null;

const DIR = path.join(process.cwd(), "content", "blog");

export function getPosts() {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter(f => /^\d{4}-\d{2}-\d{2}-.+\.json$/.test(f))
    .map(f => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")))
    .filter(p => !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getPost(slug) {
  return getPosts().find(p => p.slug === slug);
}

// LinkedIn carousels that don't have a written article yet, newest first.
export function getCarouselOnly() {
  const written = new Set(getPosts().map(p => p.carousel).filter(Boolean));
  return [...carousels].filter(c => !written.has(c.file)).sort((a, b) => b.date.localeCompare(a.date));
}

export const formatDate = iso =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const readingMinutes = post => {
  const words = [post.intro, ...(post.sections || []).flatMap(s => [s.h, ...(s.ps || []), ...(s.bullets || [])]), post.takeaway]
    .flat().filter(Boolean).join(" ").split(/\s+/).length;
  return Math.max(2, Math.round(words / 220));
};
