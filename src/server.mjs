import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "countdowns-online-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for Countdowns Online (https://countdowns.online). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "events",
    "site://countdowns-online/events",
    {
      title: "Events and Countdown Rules",
      description: "Verified event dates, recurrence rules, regional timing semantics, and custom countdown entry points.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Countdowns Online — Events and Countdown Rules\n\nLive countdown timers for game launches, movie releases, sports and holidays. See how many days until GTA 6, the World Cup, Christmas and more.\n\n## Verified details\n- The site publishes live countdowns for game launches, movie releases, sports, holidays, seasons, and cultural dates.\n- Verified event pages use canonical /<category>/<slug>/ routes and expose the target date, date status, region, time basis, verification date, and official sources.\n- The site distinguishes a calendar date from a universal release or unlock time; cinema showtimes, storefront unlocks, venue schedules, and local observances can vary by region.\n- Annual countdowns roll forward after an occurrence passes; Black Friday is derived from the Friday after US Thanksgiving.\n- The /create/ page lets a user make a free custom countdown with a title, date, description, optional image, emoji, and category, then copy a share URL or generate a share card.\n- Custom share state is encoded in /c/? parameters, and saved countdowns are stored locally in the browser.\n- The /c/ custom-countdown shell is noindex, while event pages awaiting source verification remain navigable but are excluded from search and the sitemap.\n- The site is a static client-side application; MCP clients should use the official website for current timer state and newly published events.\n\n## Site basics\n- Site ID: countdowns-online\n- Website: https://countdowns.online\n- Default locale: en\n- Locales: en\n\n## Public feature scope\n- countdown\n\n## Official website\nhttps://countdowns.online",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://countdowns-online/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\nLive countdown timers for game launches, movie releases, sports and holidays. See how many days until GTA 6, the World Cup, Christmas and more.\n\n## Which site is this?\ncountdowns-online (Countdowns Online)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://countdowns-online/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://countdowns.online",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "get_countdown_overview",
    {
      description: "Return the canonical countdown categories, verified date semantics, and public entry points exposed by the site. (Countdowns Online)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Countdowns Online — Events and Countdown Rules\n\nLive countdown timers for game launches, movie releases, sports and holidays. See how many days until GTA 6, the World Cup, Christmas and more.\n\n## Verified details\n- The site publishes live countdowns for game launches, movie releases, sports, holidays, seasons, and cultural dates.\n- Verified event pages use canonical /<category>/<slug>/ routes and expose the target date, date status, region, time basis, verification date, and official sources.\n- The site distinguishes a calendar date from a universal release or unlock time; cinema showtimes, storefront unlocks, venue schedules, and local observances can vary by region.\n- Annual countdowns roll forward after an occurrence passes; Black Friday is derived from the Friday after US Thanksgiving.\n- The /create/ page lets a user make a free custom countdown with a title, date, description, optional image, emoji, and category, then copy a share URL or generate a share card.\n- Custom share state is encoded in /c/? parameters, and saved countdowns are stored locally in the browser.\n- The /c/ custom-countdown shell is noindex, while event pages awaiting source verification remain navigable but are excluded from search and the sitemap.\n- The site is a static client-side application; MCP clients should use the official website for current timer state and newly published events.\n\nCanonical website: https://countdowns.online" },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for Countdowns Online (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://countdowns.online" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_countdowns_online",
    {
      description: "Summarize what the site is, who it's for, and how it works. — Countdowns Online",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what Countdowns Online (https://countdowns.online) is, who it's for, and how it works. Reference the canonical resources at site://countdowns-online/events and site://countdowns-online/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "choose_a_countdown_countdowns_online",
    {
      description: "Choose a countdown while respecting date verification and regional timing. — Countdowns Online",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "I want to track an event with Countdowns Online (https://countdowns.online). Ask me for the event or date, distinguish a verified calendar date from a region-specific release time, and point me to site://countdowns-online/events and the official site. Do not treat under-review dates as confirmed or claim a universal live countdown from this static summary." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
