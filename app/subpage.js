import { CircuitBackground } from "./circuit-background";
import { ThemeToggle } from "./theme-toggle";
import { email, services, projects, ldJson } from "./site-data";

export function SubpageShell({ children, jsonLd }) {
  return <>
    <a className="skip" href="#main-content">Skip to content</a>
    <header className="header">
      <a className="brand" href="/" aria-label="h/ himanshu.dev, Himanshu Bhardwaj home"><span className="brand-icon">h/</span> himanshu<span className="brand-extension">.dev</span></a>
      <nav className="subpage-nav" aria-label="Main navigation">
        <a href="/#work-with-me">Work with me</a>
        <a href="/#projects">Projects</a>
        <a href="/#open-source">Open source</a>
        <a href="/blog">Blog</a>
        <a href="/#contact">Contact</a>
      </nav>
      <ThemeToggle />
      <a className="header-download" href="/Himanshu-Bhardwaj-Resume-2026.pdf" download>Download résumé <span aria-hidden="true">↓</span></a>
    </header>
    {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />}
    <main id="main-content" className="subpage wrap">{children}</main>
    <CircuitBackground />
    <footer className="wrap">
      <span>Himanshu Bhardwaj · Senior Product Engineer</span>
      <span className="subpage-footer-links">
        {services.map(s => <a key={s.slug} href={`/${s.slug}`}>{s.short}</a>)}
        {projects.map(p => <a key={p.slug} href={`/projects/${p.slug}`}>{p.name}</a>)}
        <a href="/blog">Blog</a>
      </span>
      <a href="/">Back to portfolio ↑</a>
    </footer>
  </>;
}

export function Breadcrumbs({ items }) {
  return <nav className="crumbs" aria-label="Breadcrumb"><ol>{items.map(([label, href], i) => <li key={label}>{href && i < items.length - 1 ? <a href={href}>{label}</a> : <span aria-current="page">{label}</span>}</li>)}</ol></nav>;
}

export function ContactCta({ subject, heading = "Have something in mind?" }) {
  return <section className="sub-cta" aria-labelledby="cta-title">
    <span className="eyebrow">NEXT STEP</span>
    <h2 id="cta-title">{heading}</h2>
    <p>Tell me what you want to build. I reply with questions, then a written scope before any work starts.</p>
    <div className="actions">
      <a className="button" href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}>Email me about your project <span aria-hidden="true">↗</span></a>
      <a className="text-link" href="/#contact">Other ways to reach me <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}

export function breadcrumbLd(siteUrl, items) {
  return { "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })) };
}
