import { Metadata } from 'next';
import { CompanyInfo, Service, Project } from '@/types/strapi';

// Base SEO configuration
export const baseSEO = {
  siteName: 'Zelexsoft',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://zelexsoft.com',
  defaultTitle: 'Zelexsoft - Professional Software Development Services',
  defaultDescription:
    'Expert software development services for modern businesses. Custom web applications, mobile apps, and enterprise solutions.',
  defaultKeywords:
    'software development, web development, mobile apps, custom software, enterprise solutions, TypeScript, React, Node.js',
  twitterHandle: '@zelexsoft',
  locale: 'en_US',
};

// Generate metadata for pages
export function generatePageMetadata({
  title,
  description,
  keywords,
  path = '',
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  keywords?: string[];
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = title
    ? `${title} | ${baseSEO.siteName}`
    : baseSEO.defaultTitle;
  const fullDescription = description || baseSEO.defaultDescription;
  const fullUrl = `${baseSEO.siteUrl}${path}`;
  const allKeywords = keywords
    ? [...keywords, ...baseSEO.defaultKeywords.split(', ')]
    : baseSEO.defaultKeywords.split(', ');

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: allKeywords.join(', '),
    authors: [{ name: baseSEO.siteName }],
    creator: baseSEO.siteName,
    publisher: baseSEO.siteName,
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      type: 'website',
      locale: baseSEO.locale,
      url: fullUrl,
      siteName: baseSEO.siteName,
      title: fullTitle,
      description: fullDescription,
      images: image
        ? [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: fullTitle,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      site: baseSEO.twitterHandle,
      creator: baseSEO.twitterHandle,
      title: fullTitle,
      description: fullDescription,
      images: image ? [image] : undefined,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  };
}

// Generate service page metadata
export function generateServiceMetadata(service: Service): Metadata {
  const title = `${service.title} Services`;
  const description = service.description;
  const keywords =
    service.technologies?.data?.map(tech => tech.attributes.name) || [];

  return generatePageMetadata({
    title,
    description,
    keywords: [
      ...keywords,
      'software development',
      service.title.toLowerCase(),
    ],
    path: `/services/${service.slug}`,
  });
}

// Generate project page metadata
export function generateProjectMetadata(project: Project): Metadata {
  const title = project.title;
  const description = project.description;
  const keywords =
    project.technologies?.data?.map(tech => tech.attributes.name) || [];
  const image = project.image?.data?.attributes?.url;

  return generatePageMetadata({
    title,
    description,
    keywords: [...keywords, 'portfolio', 'case study'],
    path: `/portfolio/${project.slug}`,
    image: image
      ? `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${image}`
      : undefined,
  });
}

// Generate structured data (JSON-LD)
export function generateOrganizationSchema(companyInfo: CompanyInfo) {
  const baseUrl = baseSEO.siteUrl;

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: companyInfo.companyName,
    description: companyInfo.description,
    url: baseUrl,
    logo: companyInfo.logo?.data?.attributes?.url
      ? `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${companyInfo.logo.data.attributes.url}`
      : undefined,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: companyInfo.phone,
      email: companyInfo.email,
      contactType: 'customer service',
      availableLanguage: 'English',
    },
    address: companyInfo.address
      ? {
          '@type': 'PostalAddress',
          addressLocality: companyInfo.address,
        }
      : undefined,
    sameAs: companyInfo.socialLinks?.map(link => link.url) || [],
    foundingDate: '2020', // Update with actual founding date
    numberOfEmployees: '2-10', // Update with actual range
    industry: 'Software Development',
    serviceArea: {
      '@type': 'Place',
      name: 'Worldwide',
    },
  };
}

export function generateServiceSchema(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: baseSEO.siteName,
      url: baseSEO.siteUrl,
    },
    serviceType: service.title,
    category: 'Software Development',
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceRange: 'Contact for pricing',
    },
  };
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: baseSEO.siteName,
    description: baseSEO.defaultDescription,
    url: baseSEO.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseSEO.siteUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
