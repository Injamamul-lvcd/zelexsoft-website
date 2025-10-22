import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getService, getServices } from '@/lib/strapi';
import { Service } from '@/types/strapi';
import Link from 'next/link';
import StructuredData from '@/components/StructuredData';
import {
  generateServiceMetadata,
  generateServiceSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';

interface ServiceDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all services
export async function generateStaticParams() {
  try {
    const services = await getServices();
    return Array.isArray(services)
      ? services.map((service: any) => ({
          slug: service.slug,
        }))
      : [];
  } catch (error) {
    console.error('Error generating static params for services:', error);
    return [];
  }
}

// Generate metadata for each service
export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const service = await getService(resolvedParams.slug);

    if (!service) {
      return {
        title: 'Service Not Found - Zelexsoft',
      };
    }

    return generateServiceMetadata(service);
  } catch (error) {
    return {
      title: 'Service - Zelexsoft',
    };
  }
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  let service: Service | null = null;

  try {
    const resolvedParams = await params;
    service = await getService(resolvedParams.slug);
  } catch (error) {
    const resolvedParams = await params;
    console.error(`Error fetching service ${resolvedParams.slug}:`, error);
  }

  if (!service) {
    notFound();
  }

  // Generate structured data
  const structuredData = [
    generateBreadcrumbSchema([
      { name: 'Home', url: 'https://zelexsoft.com' },
      { name: 'Services', url: 'https://zelexsoft.com/services' },
      {
        name: service.title,
        url: `https://zelexsoft.com/services/${service.slug}`,
      },
    ]),
    generateServiceSchema(service),
  ];

  return (
    <div className="bg-white">
      <StructuredData data={structuredData} />
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container-custom py-4">
          <nav className="flex items-center space-x-2 text-sm text-secondary-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            <Link
              href="/services"
              className="hover:text-primary-600 transition-colors"
            >
              Services
            </Link>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span className="text-secondary-900 font-medium">
              {service.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom py-16 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d={service.icon || 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'}
                />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              {service.title}
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto mb-8">
              {service.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary px-8 py-3 text-lg">
                Get Started
              </Link>
              <Link href="/portfolio" className="btn-outline px-8 py-3 text-lg">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Service Details */}
      <div className="container-custom py-16 lg:py-24">
        <div className="max-w-4xl mx-auto">
          {/* Long Description */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-lg text-secondary-600 leading-relaxed">
              {service.longDescription}
            </p>
          </div>

          {/* Technologies Section */}
          {service.technologies?.data &&
            service.technologies.data.length > 0 && (
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-secondary-900 mb-8 text-center">
                  Technologies We Use
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {service.technologies.data.map(tech => (
                    <div
                      key={tech.id}
                      className="bg-white border border-gray-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <svg
                          className="w-6 h-6 text-primary-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                          />
                        </svg>
                      </div>
                      <h3 className="font-semibold text-secondary-900 text-sm">
                        {tech.attributes.name}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Features Section */}
          {service.features && service.features.length > 0 && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-secondary-900 mb-8 text-center">
                What You Get
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-secondary-900 mb-2">
                        {feature}
                      </h3>
                      <p className="text-secondary-600 text-sm">
                        Professional implementation with attention to detail and
                        best practices.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Process Overview */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-secondary-900 mb-8 text-center">
              Our Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  Discovery & Planning
                </h3>
                <p className="text-secondary-600">
                  We start by understanding your requirements, goals, and
                  technical constraints to create a comprehensive project plan.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  Development & Testing
                </h3>
                <p className="text-secondary-600">
                  Our experienced team builds your solution using industry best
                  practices, with continuous testing and quality assurance.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  Deployment & Support
                </h3>
                <p className="text-secondary-600">
                  We handle the deployment process and provide ongoing support
                  to ensure your solution continues to perform optimally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-secondary-900">
        <div className="container-custom py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Get Started with {service.title}?
            </h2>
            <p className="text-xl text-secondary-300 mb-8">
              Let&apos;s discuss your project requirements and how we can help
              bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary px-8 py-3 text-lg">
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="btn-outline-white px-8 py-3 text-lg"
              >
                See Examples
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
