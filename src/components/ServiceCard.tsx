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
  // Enhanced icons for modern services
  const defaultIcons: Record<string, string> = {
    'web-development': 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    'mobile-development': 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
    'enterprise-solutions': 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    'ai-ml-solutions': 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    'data-solutions': 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    'cloud-solutions': 'M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10',
  };

  const getIconPath = () => {
    if (service.icon && typeof service.icon === 'string') {
      return service.icon;
    }
    return defaultIcons[service.slug] || defaultIcons['web-development'];
  };

  const getGradientColors = () => {
    const gradients = [
      'from-primary-500 to-primary-700',
      'from-accent-500 to-accent-700', 
      'from-success-500 to-success-700',
      'from-purple-500 to-purple-700',
      'from-orange-500 to-orange-700',
    ];
    const index = service.id ? service.id % gradients.length : 0;
    return gradients[index];
  };

  const cardClasses = featured
    ? 'group relative card-elevated hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-[1.02] h-full flex flex-col overflow-hidden border-2 border-primary-200/60 bg-gradient-to-br from-white via-primary-50/30 to-accent-50/20'
    : 'group relative card-elevated hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-[1.02] h-full flex flex-col overflow-hidden';

  return (
    <div className={cardClasses}>
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className={`absolute inset-0 bg-gradient-to-br ${getGradientColors()} opacity-5`}></div>
      </div>

      {/* Floating Background Elements */}
      <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Service Icon */}
      <div className="relative z-10 mb-6">
        <div className={`w-16 h-16 bg-gradient-to-br ${getGradientColors()} rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-2xl transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6 relative overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <svg
            className="w-8 h-8 text-white relative z-10"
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
      </div>

      {/* Service Title */}
      <h3 className="relative z-10 text-xl font-bold mb-4 text-center text-neutral-900 group-hover:text-primary-700 transition-colors duration-300">
        {service.title}
      </h3>

      {/* Service Description */}
      <p className="relative z-10 text-neutral-600 text-center mb-6 leading-relaxed flex-grow">
        {service.description}
      </p>

      {/* Technologies */}
      {service.technologies?.data && service.technologies.data.length > 0 && (
        <div className="relative z-10 mb-6 sm:mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {service.technologies.data.slice(0, 4).map((tech, index) => (
              <span
                key={tech.id}
                className="px-3 sm:px-4 py-2 bg-gradient-to-r from-secondary-100 to-secondary-200 text-secondary-700 text-sm sm:text-base rounded-full font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech.attributes.name}
              </span>
            ))}
            {service.technologies.data.length > 4 && (
              <span className="px-3 sm:px-4 py-2 bg-gradient-to-r from-primary-100 to-primary-200 text-primary-700 text-sm sm:text-base rounded-full font-semibold shadow-md">
                +{service.technologies.data.length - 4} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Features Preview */}
      {service.features && service.features.length > 0 && (
        <div className="relative z-10 mb-6 sm:mb-8">
          <ul className="space-y-3">
            {service.features.slice(0, 3).map((feature, index) => (
              <li
                key={index}
                className="flex items-start text-sm sm:text-base text-secondary-600 group-hover:text-secondary-700 transition-colors duration-300"
              >
                <div className="w-6 h-6 bg-gradient-to-br from-success-400 to-success-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0 shadow-md">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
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

      {/* Call to Action */}
      <div className="relative z-10 mt-auto pt-6">
        <Link
          href={`/services/${service.slug}`}
          className={`group/btn block w-full text-center bg-gradient-to-r ${getGradientColors()} text-white py-3 px-6 rounded-2xl font-semibold shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden relative`}
          aria-label={`Learn more about ${service.title}`}
        >
          <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></span>
          <span className="relative z-10 flex items-center justify-center">
            Learn More
            <svg
              className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300"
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
          </span>
        </Link>
      </div>
    </div>
  );
}
