import "./globals.css";
import "./lab.css";
import "./scroll-chapters.css";
import "./portfolio-ux.css";
import { PortfolioEntrance } from "./portfolio-entrance";

const siteUrl = "https://himanshubhardwaj.com";
const title = "Himanshu Bhardwaj — Senior Product Engineer";
const description = "Senior Product Engineer building full-stack products for utilities, healthcare and HR tech. Creator of Postline, a Claude connector for LinkedIn.";
const shareImage = {
  url: "/portfolio-share-v2.jpg",
  width: 1200,
  height: 630,
  alt: "Portfolio of Himanshu Bhardwaj, Senior Product Engineer, with an orange holographic sphere",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Himanshu Bhardwaj",
    title,
    description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Himanshu Bhardwaj",
      jobTitle: "Senior Product Engineer",
      url: siteUrl,
      image: `${siteUrl}/himanshu-portrait.jpg`,
      description,
      worksFor: { "@type": "Organization", name: "Smart Energy Water" },
      knowsAbout: ["React", "Next.js", "Node.js", "Full-stack development", "Linux kernel"],
      sameAs: [
        "https://github.com/bhardwajhimanshu2515",
        "https://www.linkedin.com/in/mern-full-stack-developer",
        "https://medium.com/@bhardwajhimanshu2515",
        "https://www.npmjs.com/package/tokencharts",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Himanshu Bhardwaj",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{if(localStorage.getItem("portfolio-entrance-seen"))return}catch(e){}try{if(sessionStorage.getItem("portfolio-entrance-seen"))return}catch(e){}var r=document.documentElement;r.setAttribute("data-portfolio-entrance","");setTimeout(function(){if(!r.hasAttribute("data-portfolio-entrance-active"))r.removeAttribute("data-portfolio-entrance")},4000)})()`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <PortfolioEntrance>{children}</PortfolioEntrance></body>
    </html>
  );
}
