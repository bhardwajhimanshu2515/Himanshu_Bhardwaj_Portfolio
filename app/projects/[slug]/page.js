import { notFound } from "next/navigation";
import { SubpageShell, Breadcrumbs, ContactCta, breadcrumbLd } from "../../subpage";
import { siteUrl, services, projects, shareImage } from "../../site-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { type: "article", url: `/projects/${p.slug}`, title: p.title, description: p.description, images: [shareImage] },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [shareImage] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) notFound();
  const service = services.find(s => s.slug === p.service);
  const others = projects.filter(x => x.slug !== p.slug);
  const crumbs = [["Home", "/"], ["Projects", "/#projects"], [p.name, `/projects/${p.slug}`]];
  const software = {
    "@type": p.schemaType,
    "@id": `${siteUrl}/projects/${p.slug}#software`,
    name: p.name,
    description: p.summary,
    url: `${siteUrl}/projects/${p.slug}`,
    codeRepository: p.repo,
    author: { "@id": `${siteUrl}/#person` },
    keywords: p.stack.join(", "),
  };
  if (p.schemaType === "SoftwareApplication") { software.applicationCategory = "BusinessApplication"; software.operatingSystem = "Web"; delete software.codeRepository; software.sameAs = p.repo; }
  else { software.programmingLanguage = p.stack.includes("TypeScript") ? "TypeScript" : "JavaScript"; }
  const jsonLd = { "@context": "https://schema.org", "@graph": [software, breadcrumbLd(siteUrl, [["Home", "/"], [p.name, `/projects/${p.slug}`]])] };
  return <SubpageShell jsonLd={jsonLd}>
    <Breadcrumbs items={crumbs} />
    <section className="sub-hero">
      <span className="eyebrow">CASE STUDY / {p.kind.toUpperCase()}</span>
      <h1>{p.name}</h1>
      <p className="intro">{p.summary}</p>
      <div className="actions">{p.links.map(([label, href], i) => <a key={href} className={i === 0 ? "button" : "text-link"} href={href} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a>)}</div>
      <div className="sub-facts">{p.facts.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}</div>
    </section>
    <section className="sub-section" aria-labelledby="problem-title">
      <div><span className="eyebrow">THE PROBLEM</span><h2 id="problem-title">Why it was hard</h2></div>
      <p className="intro" style={{ marginTop: 0, maxWidth: 640 }}>{p.problem}</p>
    </section>
    <section className="sub-section" aria-labelledby="built-title">
      <div><span className="eyebrow">WHAT I BUILT</span><h2 id="built-title">How it works</h2><div className="tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div></div>
      <ul className="sub-list">{p.built.map(([t, d], i) => <li key={t}><span>0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
    </section>
    <section className="sub-section" aria-labelledby="lesson-title">
      <div><span className="eyebrow">TAKEAWAY</span><h2 id="lesson-title">What I learned</h2></div>
      <p className="intro" style={{ marginTop: 0, maxWidth: 640 }}>{p.lesson}</p>
    </section>
    <section className="sub-section" aria-labelledby="more-title">
      <div><span className="eyebrow">MORE</span><h2 id="more-title">Related</h2></div>
      <div className="related">
        <a href={`/${service.slug}`}><b>{service.name}</b><span>SERVICE</span></a>
        {others.map(o => <a key={o.slug} href={`/projects/${o.slug}`}><b>{o.name}</b><span>{o.kind}</span></a>)}
      </div>
    </section>
    <ContactCta subject={`${service.name} (via ${p.name})`} heading={`Need something like ${p.name}?`} />
  </SubpageShell>;
}
