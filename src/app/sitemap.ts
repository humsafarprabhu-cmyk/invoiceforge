import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://invoiceforge.vercel.app', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://invoiceforge.vercel.app/history', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.5 },
  ];
}
