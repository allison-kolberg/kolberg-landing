import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/landing/site';

export const dynamic = 'force-static';

/** Emitted as /sitemap.xml. URLs use the trailing-slash form the Pages build serves. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/inquiry'), changeFrequency: 'yearly', priority: 0.6 },
  ];
}
