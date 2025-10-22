import { MetadataRoute } from 'next';
import { getAllServices, getAllProjects } from '@/lib/strapi';
import { baseSEO } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = baseSEO.siteUrl;
  
  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
  ];

  try {
    // Dynamic service pages
    const services = await getAllServices();
    const servicePages = services.map((service) => ({
      url: `${baseUrl}/services/${service.attributes.slug}`,
      lastModified: new Date(service.attributes.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

    // Dynamic project pages
    const projects = await getAllProjects();
    const projectPages = projects.map((project) => ({
      url: `${baseUrl}/portfolio/${project.attributes.slug}`,
      lastModified: new Date(project.attributes.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

    return [...staticPages, ...servicePages, ...projectPages];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    // Return static pages if dynamic content fails
    return staticPages;
  }
}