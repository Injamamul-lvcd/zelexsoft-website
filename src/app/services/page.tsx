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
      {/* Modern Hero Section */}
      <div className="relative bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pattern-dots opacity-20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-accent-500/10 to-success-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative container-custom py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-100/80 to-accent-100/80 backdrop-blur-sm border border-primary-200/50 rounded-full mb-8">
              <span className="w-2 h-2 bg-primary-500 rounded-full mr-3 animate-pulse"></span>
              <span className="text-primary-700 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-neutral-900 mb-8 leading-tight">
              <span className="block mb-2">Comprehensive</span>
              <span className="bg-gradient-to-r from-primary-600 via-accent-600 to-success-600 bg-clip-text text-transparent">
                Tech Solutions
              </span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed">
              We provide next-generation software development services to help
              businesses leverage technology for growth and digital transformation.
            </p>
          </div>
        </div>
      </div>

      {/* Modern Services Grid */}
      <div className="container-custom py-20 lg:py-32">
        <div className="space-y-24">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.slug}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="flex items-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl flex items-center justify-center text-white mr-6 shadow-xl">
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d={
                          service.icon ||
                          'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
                        }
                      />
                    </svg>
                  </div>
                  <h2 className="text-4xl font-bold text-neutral-900">
                    {service.title}
                  </h2>
                </div>
                <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
                  {service.longDescription || service.description}
                </p>

                {/* Technologies */}
                {service.technologies?.data &&
                  service.technologies.data.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-lg font-bold text-neutral-900 mb-4">
                        Technologies
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {service.technologies.data.slice(0, 5).map(tech => (
                          <span
                            key={tech.id}
                            className="px-4 py-2 bg-gradient-to-r from-primary-100 to-accent-100 text-primary-700 rounded-xl text-sm font-semibold border border-primary-200/50 hover:shadow-md transition-all duration-300"
                          >
                            {tech.attributes.name}
                          </span>
                        ))}
                        {service.technologies.data.length > 5 && (
                          <span className="px-4 py-2 bg-gradient-to-r from-neutral-100 to-neutral-200 text-neutral-700 rounded-xl text-sm font-semibold">
                            +{service.technologies.data.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                {/* Features */}
                {service.features && service.features.length > 0 && (
                  <div className="mb-10">
                    <h3 className="text-lg font-bold text-neutral-900 mb-4">
                      Key Features
                    </h3>
                    <ul className="space-y-3">
                      {service.features
                        .slice(0, 4)
                        .map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center text-neutral-600"
                          >
                            <div className="w-6 h-6 bg-gradient-to-br from-success-400 to-success-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                              <svg
                                className="w-3 h-3 text-white"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </div>
                            <span className="font-medium">{feature}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn-primary group"
                  >
                    <span className="flex items-center">
                      Learn More About {service.title}
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </Link>
                  <Link href="/contact" className="btn-secondary">
                    Get Started
                  </Link>
                </div>
              </div>

              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="relative bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 rounded-3xl p-12 h-96 flex items-center justify-center overflow-hidden border border-neutral-200/50 shadow-lg hover:shadow-2xl transition-all duration-500 group">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 pattern-dots opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-full blur-xl group-hover:scale-110 transition-transform duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-accent-500/10 to-success-500/10 rounded-full blur-xl group-hover:scale-110 transition-transform duration-500"></div>
                  
                  <div className="relative text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary-600 via-primary-500 to-accent-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <svg
                        className="w-12 h-12"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d={
                            service.icon ||
                            'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
                          }
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900 group-hover:text-primary-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modern CTA Section */}
      <div className="relative bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pattern-grid opacity-5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-accent-500/20 to-success-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative container-custom py-20">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-white/80 mb-10 leading-relaxed">
              Let's discuss your project and how we can help bring your
              innovative ideas to life with cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary group">
                <span className="flex items-center">
                  Start Your Project
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
              <Link href="/portfolio" className="btn-secondary">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
