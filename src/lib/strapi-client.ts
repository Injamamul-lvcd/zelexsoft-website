'use client';

// Client-safe utilities for Strapi integration
// This file contains only functions that can safely run in the browser

// Helper function to get media URL (client-safe version)
export function getStrapiMediaUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http')) return url;

  // Use environment variable that's exposed to the client
  const baseUrl =
    process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';
  return `${baseUrl}${url}`;
}

// Transform media objects to include full URLs (client-safe version)
export function transformMediaUrls(obj: any): any {
  if (!obj) return obj;

  if (typeof obj === 'string') return obj;

  if (Array.isArray(obj)) {
    return obj.map(transformMediaUrls);
  }

  if (typeof obj === 'object') {
    const transformed: any = {};

    for (const [key, value] of Object.entries(obj)) {
      if (key === 'url' && typeof value === 'string') {
        transformed[key] = getStrapiMediaUrl(value);
      } else if (key === 'formats' && value && typeof value === 'object') {
        // Transform image format URLs
        transformed[key] = Object.entries(value).reduce(
          (acc, [formatKey, formatValue]: [string, any]) => {
            acc[formatKey] = {
              ...formatValue,
              url: getStrapiMediaUrl(formatValue.url),
            };
            return acc;
          },
          {} as any
        );
      } else {
        transformed[key] = transformMediaUrls(value);
      }
    }

    return transformed;
  }

  return obj;
}

// Helper function to format Strapi data (client-safe version)
export function formatStrapiData<T>(data: any): T | T[] {
  if (Array.isArray(data)) {
    return data.map(item => item.attributes || item);
  }
  return data.attributes || data;
}
