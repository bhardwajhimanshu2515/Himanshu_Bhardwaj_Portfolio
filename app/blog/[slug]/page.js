import { notFound } from "next/navigation";
import { SubpageShell, Breadcrumbs, ContactCta, breadcrumbLd } from "../../subpage";
import { siteUrl } from "../../site-data";
import { getPosts, getPost, formatDate, readingMinutes, linkedinFor } from "../../blog-data";
import { RichText, plain } from "../rich-text";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const image = { url: p.cover.og || p.cover.src, width: p.cover.width, height: p.cover.height, alt: p.cover.alt };
  const title = p.seoTitle || p.title;
  return {
    title: { absolute: title },
    description: p.description,
    keywords: p.tags,
    alternates: { canonical: `/blog/${p.slug}` },
    authors: [{ name: "Himanshu Bhardwaj", url: siteUrl }],
    openGraph: { type: "article", url: `/blog/${p.slug}`, title, description: p.description, images: [image], publishedTime: p.date, modifiedTime: p.updated || p.date, authors: [siteUrl], tags: p.tags },
    twitter: { card: "summary_large_image", title, description: p.description, images: [image] },
  };
}

function Figure({ image, priority }) {
  return <figure className="post-figure">
    <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading={priority ? "eager" : "lazy"} decoding="async" {...(priority ? { fetchPriority: "high" } : {})} />
    {image.caption && <figcaption>{image.caption}</figcaption>}
  </figure>;
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const all = getPosts();
  const related = all.filter(x => x.slug !== p.slug).slice(0, 3);
  const url = `${siteUrl}/blog/${p.slug}`;
  const li = linkedinFor(p);
  const crumbs = [["Home", "/"], ["Blog", "/blog"], [p.title, `/blog/${p.slug}`]];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: p.title,
        description: p.description,
        image: [`${siteUrl}${p.cover.og || p.cover.src}`],
        datePublished: p.date,
        dateModified: p.updated || p.date,
        author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: "Himanshu Bhardwaj", url: siteUrl },
        publisher: { "@id": `${siteUrl}/#person` },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        isPartOf: { "@id": `${siteUrl}/blog#blog` },
        keywords: (p.tags || []).join(", "),
        inLanguage: "en",
        ...(p.sources?.length ? { citation: p.sources.map(s => s.url) } : {}),
        ...(li ? { discussionUrl: li, sameAs: [li] } : {}),
      },
      breadcrumbLd(siteUrl, crumbs),
    ],
  };
  return <SubpageShell jsonLd={jsonLd}>
    <Breadcrumbs items={crumbs} />
    <article className="post">
      <header className="post-head">
        <span className="eyebrow">{(p.tags || []).slice(0, 3).join(" · ").toUpperCase()}</span>
        <h1>{p.title}</h1>
        <p className="intro">{plain(p.description)}</p>
        <div className="blog-meta">
          <span>By <a href="/">Himanshu Bhardwaj</a></span>
          <time dateTime={p.date}>{formatDate(p.date)}</time>
          <span>{readingMinutes(p)} min read</span>
          {li && <a href={li} target="_blank" rel="noopener">Discuss on LinkedIn ↗</a>}
        </div>
      </header>
      <Figure image={p.cover} priority />
      <div className="post-body">
        {(p.intro || []).map((t, i) => <p key={i}><RichText text={t} /></p>)}
        {(p.sections || []).map(s => <section key={s.h}>
          <h2>{s.h}</h2>
          {(s.ps || []).map((t, i) => <p key={i}><RichText text={t} /></p>)}
          {s.bullets && <ul>{s.bullets.map((t, i) => <li key={i}><RichText text={t} /></li>)}</ul>}
          {s.code && <pre><code>{s.code}</code></pre>}
          {s.image && <Figure image={s.image} />}
        </section>)}
        {p.takeaway && <aside className="post-takeaway"><strong>My take: </strong><RichText text={p.takeaway} /></aside>}
        {li && <p className="post-linkedin">I first shared this on LinkedIn. <a href={li} target="_blank" rel="noopener">Join the discussion there ↗</a></p>}
        {p.carousel && <p className="post-carousel">Prefer slides? <a href={`/carousels/${encodeURIComponent(p.carousel)}`} target="_blank" rel="noopener">See this as a LinkedIn carousel (PDF) ↗</a></p>}
        {p.sources?.length > 0 && <section className="post-sources" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources</h2>
          <ol>{p.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.name}</a></li>)}</ol>
        </section>}
      </div>
    </article>
    {related.length > 0 && <section className="sub-section" aria-labelledby="related-title">
      <div><span className="eyebrow">KEEP READING</span><h2 id="related-title">More articles</h2></div>
      <div className="related">{related.map(r => <a key={r.slug} href={`/blog/${r.slug}`}><b>{r.title}</b><span>{formatDate(r.date)}</span></a>)}<a href="/blog"><b>All articles</b><span>BLOG</span></a></div>
    </section>}
    <ContactCta subject={`Saw your article: ${p.title}`} heading="Need an MCP server or an npm package built?" />
  </SubpageShell>;
}
