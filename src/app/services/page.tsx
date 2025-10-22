import { Metadata } from 'next';
import { getServices } from '@/lib/strapi';
import { Service } from '@/types/strapi';
import Link from 'next/link';
import StructuredData from '@/components/StructuredData';
import {
  generatePageMetadata,
  generateServiceSchema,
  generateBreadcrumbSchema,
} from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title: 'Our Services',
  description:
    'Comprehensive software development services including web development, mobile apps, enterprise solutions, and consulting.',
  keywords: [
    'software development services',
    'web development',
    'mobile apps',
    'enterprise solutions',
    'technical consulting',
  ],
  path: '/services',
});

// Fallback services data in case Strapi is unavailable
const fallbackServices = [
  {
    id: 1,
    title: 'Web Development',
    description:
      'Modern, responsive web applications built with cutting-edge technologies.',
    longDescription:
      'We create scalable, performant web applications using the latest frameworks and best practices. From single-page applications to complex enterprise platforms, we deliver solutions that drive business growth.',
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    slug: 'web-development',
    technologies: {
      data: [
        {
          id: 1,
          attributes: {
            name: 'React',
            slug: 'react',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 2,
          attributes: {
            name: 'Next.js',
            slug: 'nextjs',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 3,
          attributes: {
            name: 'TypeScript',
            slug: 'typescript',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 4,
          attributes: {
            name: 'Node.js',
            slug: 'nodejs',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 5,
          attributes: {
            name: 'PostgreSQL',
            slug: 'postgresql',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      ],
    },
    features: [
      'Responsive Design',
      'SEO Optimization',
      'Performance Optimization',
      'Progressive Web Apps',
      'API Integration',
    ],
  },
  {
    id: 2,
    title: 'Mobile Applications',
    description: 'Native and cross-platform mobile apps for iOS and Android.',
    longDescription:
      'We develop high-quality mobile applications that provide exceptional user experiences across all devices. Whether you need a native app or cross-platform solution, we have the expertise to deliver.',
    icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
    slug: 'mobile-apps',
    technologies: {
      data: [
        {
          id: 6,
          attributes: {
            name: 'React Native',
            slug: 'react-native',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 7,
          attributes: {
            name: 'Flutter',
            slug: 'flutter',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 8,
          attributes: {
            name: 'Swift',
            slug: 'swift',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 9,
          attributes: {
            name: 'Kotlin',
            slug: 'kotlin',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 10,
          attributes: {
            name: 'Firebase',
            slug: 'firebase',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      ],
    },
    features: [
      'Cross-platform Development',
      'Native Performance',
      'Push Notifications',
      'Offline Functionality',
      'App Store Optimization',
    ],
  },
  {
    id: 3,
    title: 'Enterprise Solutions',
    description:
      'Scalable enterprise software solutions tailored to your business needs.',
    longDescription:
      'We build robust enterprise applications that streamline operations, improve efficiency, and support business growth. Our solutions are designed to scale with your organization.',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    slug: 'enterprise',
    technologies: {
      data: [
        {
          id: 11,
          attributes: {
            name: 'Java',
            slug: 'java',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 12,
          attributes: {
            name: 'Spring Boot',
            slug: 'spring-boot',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 13,
          attributes: {
            name: 'Microservices',
            slug: 'microservices',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 14,
          attributes: {
            name: 'Docker',
            slug: 'docker',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 15,
          attributes: {
            name: 'Kubernetes',
            slug: 'kubernetes',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      ],
    },
    features: [
      'Microservices Architecture',
      'Cloud Integration',
      'Security & Compliance',
      'Data Analytics',
      'System Integration',
    ],
  },
  {
    id: 4,
    title: 'Technical Consulting',
    description: 'Expert guidance on technology strategy and implementation.',
    longDescription:
      'Our experienced consultants help you make informed technology decisions, optimize existing systems, and plan for future growth. We provide strategic guidance to maximize your technology investments.',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    slug: 'consulting',
    technologies: {
      data: [
        {
          id: 16,
          attributes: {
            name: 'Architecture Design',
            slug: 'architecture-design',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 17,
          attributes: {
            name: 'Code Review',
            slug: 'code-review',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 18,
          attributes: {
            name: 'Performance Audit',
            slug: 'performance-audit',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 19,
          attributes: {
            name: 'Security Assessment',
            slug: 'security-assessment',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      ],
    },
    features: [
      'Technology Assessment',
      'Architecture Review',
      'Performance Optimization',
      'Security Audits',
      'Team Training',
    ],
  },
];

export default async function ServicesPage() {
  let services: Service[] = [];

  try {
    const strapiServices = await getServices();
    services = Array.isArray(strapiServices)
      ? strapiServices
      : fallbackServices;
  } catch (error) {
    console.error('Error fetching services:', error);
    services = fallbackServices;
  }

  // Ensure we have services to display
  if (!services || services.length === 0) {
    services = fallbackServices;
  }

  // Generate structured data for services
  const structuredData = [
    generateBreadcrumbSchema([
      { name: 'Home', url: 'https://zelexsoft.com' },
      { name: 'Services', url: 'https://zelexsoft.com/services' },
    ]),
    ...services.map(service => generateServiceSchema(service)),
  ];

  return (
    <div className="bg-white">
      <StructuredData data={structuredData} />
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              We provide comprehensive software development services to help
              businesses leverage technology for growth and innovation.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container-custom py-16 lg:py-24">
        <div className="space-y-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.slug}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mr-4">
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={
                          service.icon ||
                          'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
                        }
                      />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-secondary-900">
                    {service.title}
                  </h2>
                </div>
                <p className="text-lg text-secondary-600 mb-6">
                  {service.longDescription || service.description}
                </p>

                {/* Technologies */}
                {service.technologies?.data &&
                  service.technologies.data.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-secondary-900 mb-3">
                        Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.data.slice(0, 5).map(tech => (
                          <span
                            key={tech.id}
                            className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                          >
                            {tech.attributes.name}
                          </span>
                        ))}
                        {service.technologies.data.length > 5 && (
                          <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                            +{service.technologies.data.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                {/* Features */}
                {service.features && service.features.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-secondary-900 mb-3">
                      Key Features
                    </h3>
                    <ul className="space-y-2">
                      {service.features
                        .slice(0, 4)
                        .map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center text-secondary-600"
                          >
                            <svg
                              className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            {feature}
                          </li>
                        ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn-primary"
                  >
                    Learn More About {service.title}
                  </Link>
                  <Link href="/contact" className="btn-outline">
                    Get Started
                  </Link>
                </div>
              </div>

              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 h-96 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-primary-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                      <svg
                        className="w-10 h-10"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d={
                            service.icon ||
                            'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
                          }
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-secondary-900">
                      {service.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-secondary-900">
        <div className="container-custom py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-secondary-300 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your project and how we can help bring your
              ideas to life.
            </p>
            <button className="btn-primary px-8 py-3 text-lg">
              Contact Us Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
