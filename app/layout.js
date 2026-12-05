import "./globals.css";
import "./lab.css";
import "./scroll-chapters.css";
import "./portfolio-ux.css";
import "./subpage.css";
import { PortfolioEntrance } from "./portfolio-entrance";

const siteUrl = "https://himanshubhardwaj.com";
const title = "Himanshu Bhardwaj — Senior Product Engineer";
const description = "Senior Product Engineer who builds custom MCP servers and npm packages. Creator of Postline, a Claude connector, and maintainer of react-gauge-chart.";
const shareImage = {
  url: "/portfolio-share-v2.jpg",
  width: 1200,
  height: 630,
  alt: "Portfolio of Himanshu Bhardwaj, Senior Product Engineer, with an orange holographic sphere",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s" },
  description,
  alternates: { canonical: "/" },
  verification: { google: "yybZ7Cjb-8cZn6p9HDUUxvuRrbqwcMBmAf1-K3K-sFw" },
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
      knowsAbout: ["Model Context Protocol", "MCP servers", "npm packages", "React", "TypeScript", "Next.js", "Node.js", "Full-stack development", "Linux kernel"],
      makesOffer: [
        { "@type": "Offer", itemOffered: { "@id": `${siteUrl}/mcp-server-development#service` } },
        { "@type": "Offer", itemOffered: { "@id": `${siteUrl}/npm-package-development#service` } },
      ],
      sameAs: [
        "https://github.com/bhardwajhimanshu2515",
        "https://www.linkedin.com/in/mern-full-stack-developer",
        "https://medium.com/@bhardwajhimanshu2515",
        "https://www.npmjs.com/package/tokencharts",
        "https://www.npmjs.com/package/react-gauge-chart",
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
