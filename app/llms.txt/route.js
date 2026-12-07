import { siteUrl, email, github, linkedin, services, projects } from "../site-data";
import { getPosts } from "../blog-data";

export const dynamic = "force-static";

// llms.txt (llmstxt.org): a plain-Markdown map of the site for AI assistants and agents.
export function GET() {
  const line = (title, path, desc) => `- [${title.replace(/ \| .*$/, "")}](${siteUrl}${path}): ${desc}`;
  const body = `# Himanshu Bhardwaj

> Senior Product Engineer in Delhi, India. Builds MCP servers that connect AI assistants such as Claude to real APIs, and npm packages / React libraries in TypeScript. Maintainer of react-gauge-chart on npm, author of tokencharts and Postline, and a Linux kernel contributor.

Contact: ${email} · GitHub: ${github} · LinkedIn: ${linkedin}

## Services

${services.map(s => line(s.title, `/${s.slug}`, s.description)).join("\n")}

## Case studies

${projects.map(p => line(p.title, `/projects/${p.slug}`, p.description)).join("\n")}

## Blog

${getPosts().slice(0, 20).map(p => line(p.title, `/blog/${p.slug}`, p.description)).join("\n")}

## Optional

- [Home and résumé](${siteUrl}/): skills, experience, projects and contact.
- [All blog posts](${siteUrl}/blog) · [RSS](${siteUrl}/rss.xml) · [Sitemap](${siteUrl}/sitemap.xml)
`;
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
