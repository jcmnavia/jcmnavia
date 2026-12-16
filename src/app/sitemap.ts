import type {MetadataRoute} from 'next';
import {profile} from '@/app/content/profile';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profile.siteUrl,
      lastModified: process.env.NEXT_PUBLIC_LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
