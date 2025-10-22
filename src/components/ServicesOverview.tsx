'use client';

import { Service } from '@/types/strapi';
import ServiceCard from './ServiceCard';
import Link from 'next/link';

interface ServicesOverviewProps {
  services: Service[];
  showAll?: boolean;
}

export default function ServicesOverview({
  services,
  showAll = false,
}: ServicesOverviewProps) {
  // Show only first 3 services for homepage overview, or all if showAll is true
  const displayServices = showAll ? services : services.slice(0, 3);

  // Fallback services if Strapi data is not available
  const fallbackServices: Service[] = [
    {
      id: 1,
      title: 'Web Development',
      description:
        'Modern, responsive web applications built with the latest technologies and best practices.',
      longDescription: '',
      icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
      technologies: { data: [] },
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance'],
      slug: 'web-development',
    },
    {
      id: 2,
      title: 'Mobile Apps',
      description:
        'Native and cross-platform mobile applications for iOS and Android devices.',
      longDescription: '',
      icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
      technologies: { data: [] },
      features: ['Cross-Platform', 'Native Performance', 'App Store Ready'],
      slug: 'mobile-development',
    },
    {
      id: 3,
      title: 'Enterprise Solutions',
      description:
        'Scalable enterprise software solutions tailored to your specific business needs.',
      longDescription: '',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
      technologies: { data: [] },
      features: [
        'Scalable Architecture',
        'Custom Solutions',
        'Integration Ready',
      ],
      slug: 'enterprise-solutions',
    },
  ];

  const servicesToDisplay =
    displayServices.length > 0 ? displayServices : fallbackServices;

  return (
    <section
      className="py-16 lg:py-24 bg-white"
      aria-labelledby="services-heading"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 px-4 sm:px-0">
          <h2
            id="services-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary-900 mb-4"
          >
            Our Services
          </h2>
          <p className="text-base sm:text-lg text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            We offer comprehensive software development services to help your
            business thrive in the digital world. From web applications to
            mobile apps and enterprise solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="responsive-grid mb-8 sm:mb-12">
          {servicesToDisplay.map((service, index) => (
            <ServiceCard
              key={service.slug || index}
              service={service}
              featured={index === 1} // Make middle service featured
            />
          ))}
        </div>

        {/* Call to Action - Only show on homepage (when not showing all) */}
        {!showAll && (
          <div className="text-center px-4 sm:px-0">
            <Link
              href="/services"
              className="inline-flex items-center justify-center btn-primary px-6 sm:px-8 py-4 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label="View all Zelexsoft services"
            >
              View All Services
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        )}

        {/* Additional Info Section */}
        <div className="mt-12 sm:mt-16 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-6 sm:p-8 lg:p-12 mx-4 sm:mx-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-secondary-900 mb-4">
                Why Choose Zelexsoft?
              </h3>
              <p className="text-sm sm:text-base text-secondary-600 mb-6 leading-relaxed">
                We combine technical expertise with business understanding to
                deliver solutions that not only work perfectly but also drive
                your business forward.
              </p>
              <div className="space-y-3">
                <div className="flex items-center min-h-[44px]">
                  <svg
                    className="w-5 h-5 text-green-500 mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm sm:text-base text-secondary-700 font-medium">
                    Expert Development Team
                  </span>
                </div>
                <div className="flex items-center min-h-[44px]">
                  <svg
                    className="w-5 h-5 text-green-500 mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm sm:text-base text-secondary-700 font-medium">
                    Agile Development Process
                  </span>
                </div>
                <div className="flex items-center min-h-[44px]">
                  <svg
                    className="w-5 h-5 text-green-500 mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm sm:text-base text-secondary-700 font-medium">
                    24/7 Support & Maintenance
                  </span>
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="inline-block bg-white rounded-2xl p-6 sm:p-8 shadow-lg w-full sm:w-auto">
                <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                  100+
                </div>
                <div className="text-sm sm:text-base text-secondary-600 font-medium mb-4">
                  Projects Completed
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                  5+
                </div>
                <div className="text-sm sm:text-base text-secondary-600 font-medium mb-4">
                  Years Experience
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-primary-600 mb-2">
                  24/7
                </div>
                <div className="text-sm sm:text-base text-secondary-600 font-medium">
                  Support Available
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
