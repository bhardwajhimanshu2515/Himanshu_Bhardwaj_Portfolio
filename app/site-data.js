export const siteUrl = "https://himanshubhardwaj.com";
export const email = "bhardwajhimanshu2515@gmail.com";
export const github = "https://github.com/bhardwajhimanshu2515";
export const linkedin = "https://www.linkedin.com/in/mern-full-stack-developer";
export const medium = "https://medium.com/@bhardwajhimanshu2515";

export const services = [
  {
    slug: "mcp-server-development",
    name: "Custom MCP server development",
    short: "Custom MCP servers",
    eyebrow: "SERVICE / MCP SERVERS",
    title: "Custom MCP Server Development | Himanshu Bhardwaj",
    description: "I build custom MCP servers that connect Claude, Cursor and other AI assistants to your APIs and internal tools, with OAuth, safe retries and tests.",
    headline: "Custom MCP servers that connect AI assistants to your product.",
    intro: "The Model Context Protocol (MCP) lets Claude, Cursor and other AI assistants use your tools and data. I design, build and ship MCP servers that are secure, tested and ready for real users, not demos.",
    proof: { label: "Built and shipped: Postline", href: "/projects/postline", text: "A Claude connector for LinkedIn with 7 tools, 2 OAuth flows and 36 end-to-end checks, running on Cloudflare Workers." },
    deliverables: [
      ["Tool design", "Clear tools, inputs and descriptions so the AI calls the right thing at the right time."],
      ["Authentication", "OAuth 2.1 for remote servers, with your users' tokens encrypted and never exposed to the AI."],
      ["Remote or local", "Remote servers over Streamable HTTP for connectors, or local stdio servers for desktop and developer tools."],
      ["Reliability", "Idempotent actions, retries and rate-limit handling, so nothing runs twice."],
      ["Tests and docs", "End-to-end checks against real clients, plus setup docs your users can follow."],
    ],
    stack: ["TypeScript", "Model Context Protocol", "OAuth 2.1", "Node.js", "Cloudflare Workers", "D1 + KV", "REST APIs"],
    steps: [
      ["Scope", "We agree on the tools, the data they touch and who will use them. You get a written scope before any code."],
      ["Build", "I build the server, auth and tools, sharing a working version early so you can try it in your AI client."],
      ["Harden", "Retries, rate limits, error messages and end-to-end tests across the clients you care about."],
      ["Ship", "Deployment, documentation and handover, with the code in your repository."],
    ],
    faqs: [
      ["What is an MCP server?", "An MCP server is a small service that exposes tools and data to AI assistants through the Model Context Protocol, so an assistant like Claude can take real actions in your product."],
      ["Which AI clients will it work with?", "Any client that supports MCP, including Claude (claude.ai, Claude Desktop and Claude Code) and Cursor. I test against the clients your users actually use."],
      ["Can you connect it to our internal API?", "Yes. Most MCP servers I build wrap an existing REST API or database, adding the auth and safety checks an AI assistant needs."],
      ["Remote or local server?", "Remote servers suit connectors that many people sign in to. Local servers suit developer tools that run on one machine. I help you pick the right one in the scoping step."],
      ["How do we start?", "Email me what you want the AI to be able to do. I reply with questions, then a written scope and estimate before any work begins."],
    ],
  },
  {
    slug: "npm-package-development",
    name: "npm package development",
    short: "npm packages",
    eyebrow: "SERVICE / NPM PACKAGES",
    title: "npm Package & React Library Development | Himanshu Bhardwaj",
    description: "I build and maintain npm packages and React libraries in TypeScript: typed, tested, SSR-safe and well documented. Maintainer of react-gauge-chart.",
    headline: "npm packages and React libraries other teams can depend on.",
    intro: "I build, publish and maintain JavaScript and TypeScript packages: React component libraries, SDK wrappers and utilities. I maintain react-gauge-chart (270k+ monthly downloads) and authored tokencharts.",
    proof: { label: "Maintainer: react-gauge-chart", href: "/projects/react-gauge-chart", text: "Made a maintainer after 9 merged pull requests on a package with 270k+ monthly downloads, with no breaking changes for existing users." },
    deliverables: [
      ["TypeScript first", "Full type definitions so users get autocomplete and errors in their editor."],
      ["Works everywhere", "ESM and CommonJS builds, server-side rendering safe, and a small dependency footprint."],
      ["Tested releases", "Unit and visual checks against previous releases, so updates don't break existing users."],
      ["Docs and demo", "A README people can follow in five minutes, plus a live demo page."],
      ["Publishing", "Semantic versioning, changelogs and automated publishing to npm."],
    ],
    stack: ["TypeScript", "React", "Node.js", "SVG / D3.js", "Vite", "Jest", "GitHub Actions", "npm"],
    steps: [
      ["Scope", "We agree on the API: what users import, the props or functions, and what stays out."],
      ["Build", "I build the package with types, tests and a demo page you can try early."],
      ["Publish", "Versioned release to npm with a README, changelog and automated publishing."],
      ["Maintain", "Optional ongoing maintenance: issues, pull requests and safe releases."],
    ],
    faqs: [
      ["Can you take over an existing package?", "Yes. I became a maintainer of react-gauge-chart by fixing re-render loops, SSR crashes and animation bugs without breaking existing users."],
      ["Will it work with Next.js and server rendering?", "Yes. I build packages to be SSR-safe and test them in React and Next.js projects."],
      ["Do you write TypeScript types?", "Every package ships with TypeScript types, whether it is written in TypeScript or plain JavaScript."],
      ["Can it be private?", "Yes. I can publish to a private npm scope or GitHub Packages instead of the public registry."],
      ["How do we start?", "Email me what the package should do and who will use it. I reply with a proposed API, scope and estimate."],
    ],
  },
];

export const projects = [
  {
    slug: "postline",
    name: "Postline",
    kind: "MCP server · Claude connector",
    title: "Postline: Claude MCP Connector for LinkedIn | Case Study",
    description: "Case study: how I built Postline, an MCP server that lets Claude write, schedule and publish LinkedIn posts, with OAuth 2.1 on Cloudflare Workers.",
    summary: "A Claude connector (MCP server) that writes, schedules, publishes, edits and deletes LinkedIn posts. Tell Claude \"post this Monday at 9 am\" and close the laptop. It goes live on time.",
    service: "mcp-server-development",
    facts: [["7", "tools for Claude"], ["2", "OAuth flows"], ["36", "end-to-end checks"], ["8", "post types"]],
    problem: "Posting to LinkedIn from an AI assistant needs more than an API call. The assistant must never see the user's LinkedIn token, scheduled posts must go out on time even when the laptop is closed, and a retry must never publish the same post twice.",
    built: [
      ["You write", "Draft the post with Claude, then say when it should go out: now, or Monday at 9 am."],
      ["Postline holds it", "The post is encrypted (AES-256-GCM) and stored in D1. Claude only ever holds a Postline token, never the LinkedIn one."],
      ["It goes live", "A cron runs every minute and claims due posts atomically, so nothing posts twice. Failures retry after 2, 10 and 30 minutes."],
    ],
    lesson: "The tools were the easy part. OAuth, token lifetimes, retries that never double-post and LinkedIn's rules were the real work.",
    stack: ["TypeScript", "Model Context Protocol", "OAuth 2.1", "Cloudflare Workers", "D1 + KV", "Cron", "LinkedIn API"],
    links: [["View the code", "https://github.com/bhardwajhimanshu2515/postline"], ["Read how I built it", medium]],
    schemaType: "SoftwareApplication",
    repo: "https://github.com/bhardwajhimanshu2515/postline",
  },
  {
    slug: "tokencharts",
    name: "tokencharts",
    kind: "npm package · React + TypeScript",
    title: "tokencharts: React Charts for LLM Token Usage and Cost",
    description: "Case study: tokencharts, my npm package of React and TypeScript charts for LLM token usage, cost, latency and prompt-cache savings across AI providers.",
    summary: "A React and TypeScript library for tracking LLM token usage, cost, latency and prompt-cache savings, published on npm.",
    service: "npm-package-development",
    facts: [["5", "AI providers normalised"], ["0", "dependencies in the core"], ["SVG", "charts, no canvas"], ["SSR", "core runs on the server"]],
    problem: "Every AI provider reports token usage in a different shape, so teams end up writing the same conversion and charting code again and again.",
    built: [
      ["Normalise", "One usage format for OpenAI, Anthropic, Gemini, Bedrock and the Vercel AI SDK."],
      ["Calculate", "A dependency-free core that works out cost, latency and prompt-cache savings, and also runs on the server."],
      ["Chart", "Ready-made React SVG charts for usage and cost over time."],
    ],
    lesson: "A small, dependency-free core makes a package easy to trust and easy to use anywhere, from a dashboard to a server job.",
    stack: ["React", "TypeScript", "SVG", "LLM observability", "npm"],
    links: [["Package on npm", "https://www.npmjs.com/package/tokencharts"], ["Live demo", "https://bhardwajhimanshu2515.github.io/tokencharts/"], ["Repository", "https://github.com/bhardwajhimanshu2515/tokencharts"]],
    schemaType: "SoftwareSourceCode",
    repo: "https://github.com/bhardwajhimanshu2515/tokencharts",
  },
  {
    slug: "react-gauge-chart",
    name: "react-gauge-chart",
    kind: "npm package · Maintainer",
    title: "react-gauge-chart: Maintaining a 270k/Month npm Package",
    description: "How I became a maintainer of react-gauge-chart, a React npm package with 270k+ monthly downloads, by fixing SSR crashes and re-render loops safely.",
    summary: "A React gauge chart package with 270k+ monthly downloads on npm. The owner made me a maintainer on npm and GitHub after 9 merged pull requests.",
    service: "npm-package-development",
    facts: [["270k+", "monthly downloads"], ["9", "merged pull requests"], ["0", "breaking changes"], ["2", "React versions checked"]],
    problem: "A widely used package had re-render loops, server-side rendering crashes and needle animation bugs. Any fix had to keep working for thousands of existing apps.",
    built: [
      ["Fix", "Removed re-render loops, server-side rendering crashes and needle animation bugs."],
      ["Extend", "Added opt-in props for needle clamping and arc labels, so existing users see no change."],
      ["Verify", "Checked every change against the previous release's SVG output in React 17 and 18."],
    ],
    lesson: "In a popular package, the safest change is one existing users never notice. Opt-in props and output comparisons make that possible.",
    stack: ["React", "D3.js", "SSR", "npm"],
    links: [["Package on npm", "https://www.npmjs.com/package/react-gauge-chart"], ["Repository", "https://github.com/Martin36/react-gauge-chart"]],
    schemaType: "SoftwareSourceCode",
    repo: "https://github.com/Martin36/react-gauge-chart",
  },
];

export const shareImage = { url: "/portfolio-share-v2.jpg", width: 1200, height: 630, alt: "Portfolio of Himanshu Bhardwaj, Senior Product Engineer, with an orange holographic sphere" };

export const ldJson = data => JSON.stringify(data).replace(/</g, "\\u003c");
