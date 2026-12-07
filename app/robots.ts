import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/landing/site';

export const dynamic = 'force-static';

/**
 * Emitted as /robots.txt. Every crawler is welcome, AI answer engines
 * included (GPTBot, ClaudeBot, PerplexityBot, Google-Extended): being cited in
 * AI answers is the point.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
