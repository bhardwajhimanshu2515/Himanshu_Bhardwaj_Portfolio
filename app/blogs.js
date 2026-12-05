import index from "../content/blog/index.json";

// Homepage "Blogs" section: only the three newest entries; everything else lives on /blog.
const fmt = iso => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function Blogs() {
  return <section id="blogs" data-motion-chapter="blogs" className="section wrap two-column" aria-labelledby="blogs-title">
    <div className="section-aside">
      <span className="eyebrow">WRITING</span>
      <h2 id="blogs-title">Blogs</h2>
      <p>Notes on AI, security, Linux and open source for developers.</p>
      <a className="text-link" href="/blog">All {index.total} posts →</a>
    </div>
    <div className="career-log">
      {index.latest.map(post => {
        const external = post.kind === "carousel";
        const ext = external ? { target: "_blank", rel: "noreferrer" } : {};
        return <article className="role" key={post.href}>
          <div className="role-meta"><time dateTime={post.date}>{fmt(post.date)}</time><span>{external ? "PDF CAROUSEL" : "ARTICLE"}</span></div>
          <h3><a href={post.href} {...ext}>{post.title}</a></h3>
          {post.description && <p>{post.description}</p>}
          <a className="text-link" href={post.href} {...ext}>{external ? "Read the carousel ↗" : "Read the article →"}</a>
          {post.linkedin && <a className="text-link blog-li" href={post.linkedin} target="_blank" rel="noreferrer">LinkedIn post ↗</a>}
        </article>;
      })}
    </div>
  </section>;
}
