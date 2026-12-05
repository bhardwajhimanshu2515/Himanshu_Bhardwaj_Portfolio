import { SubpageShell, Breadcrumbs, ContactCta, breadcrumbLd } from "./subpage";
import { siteUrl, services, projects, shareImage } from "./site-data";

export function serviceMetadata(slug) {
  const s = services.find(x => x.slug === slug);
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { type: "website", url: `/${s.slug}`, title: s.title, description: s.description, images: [shareImage] },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: [shareImage] },
  };
}

export function ServicePage({ slug }) {
  const s = services.find(x => x.slug === slug);
  const related = projects.filter(p => p.service === slug);
  const crumbs = [["Home", "/"], [s.name, `/${s.slug}`]];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${siteUrl}/${s.slug}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.description,
        url: `${siteUrl}/${s.slug}`,
        provider: { "@id": `${siteUrl}/#person` },
        areaServed: "Worldwide",
      },
      { "@type": "FAQPage", mainEntity: s.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      breadcrumbLd(siteUrl, crumbs),
    ],
  };
  return <SubpageShell jsonLd={jsonLd}>
    <Breadcrumbs items={crumbs} />
    <section className="sub-hero">
      <span className="eyebrow">{s.eyebrow}</span>
      <h1>{s.headline}</h1>
      <p className="intro">{s.intro}</p>
      <div className="actions">
        <a className="button" href={`mailto:bhardwajhimanshu2515@gmail.com?subject=${encodeURIComponent(s.name)}`}>Start a project <span aria-hidden="true">↗</span></a>
        <a className="text-link" href="#how-i-work">How I work <span aria-hidden="true">↓</span></a>
      </div>
      <a className="proof-card" href={s.proof.href}><span className="eyebrow">PROOF</span><strong>{s.proof.label}</strong><p>{s.proof.text}</p></a>
    </section>
    <section className="sub-section" aria-labelledby="deliver-title">
      <div><span className="eyebrow">WHAT YOU GET</span><h2 id="deliver-title">What I deliver</h2><p>Production-ready work, with the code in your repository.</p></div>
      <ul className="sub-list">{s.deliverables.map(([t, d], i) => <li key={t}><span>0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
    </section>
    <section className="sub-section" id="how-i-work" aria-labelledby="steps-title">
      <div><span className="eyebrow">PROCESS</span><h2 id="steps-title">How I work</h2><p>Four steps, with something you can try early.</p><div className="tags">{s.stack.map(t => <span key={t}>{t}</span>)}</div></div>
      <ul className="sub-list">{s.steps.map(([t, d], i) => <li key={t}><span>0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
    </section>
    <section className="sub-section" aria-labelledby="work-title">
      <div><span className="eyebrow">CASE STUDIES</span><h2 id="work-title">Work I've shipped</h2></div>
      <div className="related">{related.map(p => <a key={p.slug} href={`/projects/${p.slug}`}><b>{p.name}</b><span>{p.kind}</span></a>)}</div>
    </section>
    <section className="sub-section faq" aria-labelledby="faq-title">
      <div><span className="eyebrow">FAQ</span><h2 id="faq-title">Common questions</h2></div>
      <div>{s.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <ContactCta subject={s.name} />
  </SubpageShell>;
}
