// Builds content/blog/index.json: the newest entries (articles plus any carousel without an
// article) for the homepage "Blogs" section, which is a client component and can't read files.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dir = path.join(root, "content", "blog");
const posts = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}-.+\.json$/.test(f))
      .map(f => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"))).filter(p => !p.draft)
  : [];
const carousels = JSON.parse(fs.readFileSync(path.join(root, "public", "carousels", "log.json"), "utf8"));
const linkedinPath = path.join(dir, "linkedin.json");
const linkedinByDate = fs.existsSync(linkedinPath) ? JSON.parse(fs.readFileSync(linkedinPath, "utf8")) : {};
const written = new Set(posts.map(p => p.carousel).filter(Boolean));

const entries = [
  ...posts.map(p => ({ kind: "article", date: p.date, title: p.title, description: p.description, href: `/blog/${p.slug}`, cover: p.cover?.src || null, coverAlt: p.cover?.alt || "", linkedin: p.linkedin || linkedinByDate[p.date] || null })),
  ...carousels.filter(c => !written.has(c.file)).map(c => ({ kind: "carousel", date: c.date, title: c.title, description: "", href: `/carousels/${encodeURIComponent(c.file)}`, cover: null, coverAlt: "", linkedin: linkedinByDate[c.date] || null })),
].sort((a, b) => b.date.localeCompare(a.date));

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "index.json"), JSON.stringify({ total: entries.length, latest: entries.slice(0, 3) }, null, 2) + "\n");
console.log(`blog index: ${posts.length} articles, ${entries.length} entries`);
