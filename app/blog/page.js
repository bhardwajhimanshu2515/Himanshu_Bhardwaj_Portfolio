import { SubpageShell, Breadcrumbs, breadcrumbLd } from "../subpage";
import { siteUrl, shareImage } from "../site-data";
import { getPosts, getCarouselOnly, formatDate, readingMinutes, linkedinFor } from "../blog-data";

const title = "Blog: AI, Security & Engineering Notes | Himanshu Bhardwaj";
const description = "Articles by Himanshu Bhardwaj on AI, security, Linux and open source, written for developers: what happened, why it matters and what to do about it.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": [{ url: "/rss.xml", title: "Himanshu Bhardwaj: blog" }] } },
  openGraph: { type: "website", url: "/blog", title, description, images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export default function BlogIndex() {
  const posts = getPosts();
  const carousels = getCarouselOnly();
  const crumbs = [["Home", "/"], ["Blog", "/blog"]];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${siteUrl}/blog#blog`,
        name: "Himanshu Bhardwaj: blog",
        description,
        url: `${siteUrl}/blog`,
        author: { "@id": `${siteUrl}/#person` },
        blogPost: posts.map(p => ({ "@type": "BlogPosting", headline: p.title, url: `${siteUrl}/blog/${p.slug}`, datePublished: p.date })),
      },
      breadcrumbLd(siteUrl, crumbs),
    ],
  };
  return <SubpageShell jsonLd={jsonLd}>
    <Breadcrumbs items={crumbs} />
    <section className="sub-hero">
      <span className="eyebrow">WRITING</span>
      <h1>Blog</h1>
      <p className="intro">Notes on AI, security, Linux and open source for developers: what happened, why it matters and what to do about it. A new article most days. <a className="text-link" href="/rss.xml">RSS feed ↗</a></p>
    </section>
    {posts.length > 0 && <section className="blog-list" aria-label="Articles">
      {posts.map(p => <article className="blog-card" key={p.slug}>
        {p.cover && <a href={`/blog/${p.slug}`} tabIndex={-1} aria-hidden="true"><img src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} loading="lazy" decoding="async" /></a>}
        <div>
          <div className="blog-meta"><time dateTime={p.date}>{formatDate(p.date)}</time><span>{readingMinutes(p)} min read</span></div>
          <h2><a href={`/blog/${p.slug}`}>{p.title}</a></h2>
          <p>{p.description}</p>
          <a className="text-link" href={`/blog/${p.slug}`}>Read the article →</a>
          {linkedinFor(p) && <a className="text-link blog-li" href={linkedinFor(p)} target="_blank" rel="noopener">LinkedIn post ↗</a>}
        </div>
      </article>)}
    </section>}
    {carousels.length > 0 && <section className="sub-section" aria-labelledby="carousels-title">
      <div><span className="eyebrow">ARCHIVE</span><h2 id="carousels-title">LinkedIn carousels</h2><p>Earlier posts, as slide decks.</p></div>
      <ul className="sub-list">{carousels.map((c, i) => <li key={c.file}><span>{String(i + 1).padStart(2, "0")}</span><div><h3><a href={`/carousels/${encodeURIComponent(c.file)}`} target="_blank" rel="noopener">{c.title}</a></h3><p>{formatDate(c.date)} · PDF carousel{linkedinFor(c) && <> · <a href={linkedinFor(c)} target="_blank" rel="noopener">LinkedIn post ↗</a></>}</p></div></li>)}</ul>
    </section>}
  </SubpageShell>;
}
