export type DocLink = { slug: string; title: string };
export type DocGroup = { title: string; items: DocLink[] };

export const docsNav: DocGroup[] = [
  {
    title: "Getting Started",
    items: [
      { slug: "quickstart", title: "Quickstart" },
      { slug: "use-cases", title: "Use Cases & Recipes" },
      { slug: "gateway", title: "Gateway" },
      { slug: "configuration", title: "Configuration" },
      { slug: "cli-reference", title: "CLI Reference" },
      { slug: "web-ui", title: "Web UI" },
      { slug: "sessions", title: "Sessions & History" },
      { slug: "glossary", title: "Glossary" },
    ],
  },
  {
    title: "Feature Guides",
    items: [
      { slug: "features", title: "Feature Catalog" },
      { slug: "router", title: "Covenant Router" },
      { slug: "outcome-contracts", title: "Outcome Contracts" },
      { slug: "cost-and-receipts", title: "Cost & Receipts" },
      { slug: "tool-compression", title: "Tool Compression" },
      { slug: "memory", title: "Memory" },
      { slug: "skills", title: "Skills" },
      { slug: "compaction-and-cache", title: "Compaction & Cache" },
    ],
  },
  {
    title: "Surfaces & Operations",
    items: [
      { slug: "channels", title: "Channels" },
      { slug: "channel-budgets", title: "Channel Budgets" },
      { slug: "providers-and-models", title: "Providers & Models" },
      { slug: "search", title: "Web Search" },
      { slug: "artifacts-and-media", title: "Artifacts & Media" },
      { slug: "tools-and-sandbox", title: "Tools & Sandbox" },
      { slug: "approvals-and-permissions", title: "Approvals & Permissions" },
      { slug: "agents", title: "Durable Agents" },
      { slug: "scheduling", title: "Scheduling" },
      { slug: "mcp-server", title: "MCP Server" },
      { slug: "usage-and-cost", title: "Usage & Cost" },
      { slug: "diagnostics-and-replay", title: "Diagnostics & Replay" },
      { slug: "operations", title: "Operations" },
      { slug: "troubleshooting", title: "Troubleshooting" },
    ],
  },
];

export const flatDocs: DocLink[] = docsNav.flatMap((g) => g.items);

export function getAdjacent(slug: string) {
  const idx = flatDocs.findIndex((d) => d.slug === slug);
  return {
    prev: idx > 0 ? flatDocs[idx - 1] : null,
    next: idx >= 0 && idx < flatDocs.length - 1 ? flatDocs[idx + 1] : null,
  };
}

export function findDoc(slug: string) {
  for (const group of docsNav) {
    const item = group.items.find((i) => i.slug === slug);
    if (item) return { ...item, group: group.title };
  }
  return null;
}
