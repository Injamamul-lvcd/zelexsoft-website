'use client';

import { Service } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi-client';
import Link from 'next/link';
import Image from 'next/image';

interface ServiceCardProps {
  service: Service;
  featured?: boolean;
}

export default function ServiceCard({
  service,
  featured = false,
}: ServiceCardProps) {
  // Default icons for services if no icon is provided
  const defaultIcons: Record<string, string> = {
    'web-development': 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    'mobile-development':
      'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
    'enterprise-solutions':
      'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    'cloud-solutions':
      'M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10',
    'api-development':
      'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    consulting:
      'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  };

  const getIconPath = () => {
    if (service.icon && typeof service.icon === 'string') {
      return service.icon;
    }
    return defaultIcons[service.slug] || defaultIcons['web-development'];
  };

  const cardClasses = featured
    ? 'card hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-primary-200 bg-gradient-to-br from-white to-primary-50 h-full flex flex-col'
    : 'card hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col';

  return (
    <div className={cardClasses}>
      {/* Service Icon */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-primary-200 transition-colors duration-300">
        <svg
          className="w-7 h-7 sm:w-8 sm:h-8 text-primary-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d={getIconPath()}
          />
        </svg>
      </div>

      {/* Service Title */}
      <h3 className="text-lg sm:text-xl font-semibold mb-3 text-center text-secondary-900">
        {service.title}
      </h3>

      {/* Service Description */}
      <p className="text-sm sm:text-base text-secondary-600 text-center mb-4 sm:mb-6 leading-relaxed flex-grow">
        {service.description}
      </p>

      {/* Technologies */}
      {service.technologies?.data && service.technologies.data.length > 0 && (
        <div className="mb-4 sm:mb-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {service.technologies.data.slice(0, 4).map(tech => (
              <span
                key={tech.id}
                className="px-2 sm:px-3 py-1 bg-secondary-100 text-secondary-700 text-xs sm:text-sm rounded-full font-medium"
              >
                {tech.attributes.name}
              </span>
            ))}
            {service.technologies.data.length > 4 && (
              <span className="px-2 sm:px-3 py-1 bg-secondary-100 text-secondary-700 text-xs sm:text-sm rounded-full font-medium">
                +{service.technologies.data.length - 4} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Features Preview */}
      {service.features && service.features.length > 0 && (
        <div className="mb-4 sm:mb-6">
          <ul className="space-y-2">
            {service.features.slice(0, 3).map((feature, index) => (
              <li
                key={index}
                className="flex items-start text-xs sm:text-sm text-secondary-600"
              >
                <svg
                  className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5"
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
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Call to Action */}
      <div className="mt-auto pt-4">
        <Link
          href={`/services/${service.slug}`}
          className="block w-full text-center btn-outline py-3 font-medium hover:bg-primary-600 hover:text-white transition-all duration-200 touch-manipulation"
          aria-label={`Learn more about ${service.title}`}
        >
          Learn More
          <svg
            className="w-4 h-4 ml-2 inline-block"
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
    </div>
  );
}
