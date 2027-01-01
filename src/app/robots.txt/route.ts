import { NextResponse } from 'next/server';

export const dynamic = 'force-static';
export const revalidate = 86400;

const CRAWLER_AGENTS = [
  '*',
  'Googlebot',
  'Googlebot-Image',
  'Google-Extended',
  'bingbot',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'DuckAssistBot',
  'Applebot',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'anthropic-ai',
  'cohere-ai',
  'Amazonbot',
];

const COMMON_DISALLOW_RULES = [
  'Disallow: /admin',
  'Disallow: /admin/*',
  'Disallow: /login',
  'Disallow: /api/admin/*',
  'Disallow: /api/auth/*',
  'Disallow: /*?*view=*',
  'Disallow: /*?*category=*',
  'Disallow: /*?*focus=*',
  'Disallow: /cdn-cgi/',
].join('\n');

export async function GET() {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.inmobiliariamontano.uy'
  ).replace(/\/+$/, '');

  const agentBlocks = CRAWLER_AGENTS.map(
    (agent) => `User-agent: ${agent}\nAllow: /\n${COMMON_DISALLOW_RULES}`
  ).join('\n\n');

  const robotsTxt = `${agentBlocks}

# Content Signals for AI Agents (contentsignals.org / IETF RFC draft)
# Content-Signal: ai-train=yes, search=yes, ai-input=yes

# Discovery
Sitemap: ${baseUrl}/sitemap.xml
# Catalog: ${baseUrl}/google-catalog.xml
# Agentmap: ${baseUrl}/.well-known/ai-catalog.json
# LLMs: ${baseUrl}/llms.txt
# LLMs-Full: ${baseUrl}/llms-full.txt
`;

  return new NextResponse(robotsTxt, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      Link: `</llms.txt>; rel="alternate"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown", </.well-known/ai-catalog.json>; rel="service-desc"`,
    },
  });
}
