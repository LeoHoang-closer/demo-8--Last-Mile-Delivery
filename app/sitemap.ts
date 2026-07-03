export const dynamic = 'force-static';
import { MetadataRoute } from 'next';

import { LOCALES } from '../lp-system/config/preferences';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://fahrly.de';
  
  return LOCALES.flatMap((locale) => [
    {
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    }
  ]);
}
