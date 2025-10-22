'use client';

import { CompanyInfo } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi-client';
import Link from 'next/link';
import Image from 'next/image';

interface HeroSectionProps {
  companyInfo?: CompanyInfo | null;
}

export default function HeroSection({ companyInfo }: HeroSectionProps) {
  // Fallback content if Strapi data is not available
  const heroContent = {
    companyName: companyInfo?.companyName || 'Zelexsoft',
    tagline:
      companyInfo?.tagline || 'Professional Software Development Services',
    description:
      companyInfo?.description ||
      'We build custom web applications, mobile apps, and enterprise solutions for modern businesses. Transform your ideas into powerful software solutions.',
    logo: companyInfo?.logo?.data
      ? getStrapiMediaUrl(companyInfo.logo.data.attributes.url)
      : null,
  };

  return (
    <section
      className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden"
      aria-labelledby="hero-heading"
      role="banner"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative container-custom py-20 lg:py-32">
        <div className="text-center max-w-5xl mx-auto">
          {/* Logo */}
          {heroContent.logo && (
            <div className="mb-8 flex justify-center">
              <div className="relative w-20 h-20 lg:w-24 lg:h-24">
                <Image
                  src={heroContent.logo}
                  alt={`${heroContent.companyName} logo`}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          )}

          {/* Main Heading */}
          <h1
            id="hero-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-secondary-900 mb-4 sm:mb-6 leading-tight px-2 sm:px-0"
          >
            Welcome to{' '}
            <span className="text-primary-600 relative block sm:inline">
              {heroContent.companyName}
              <div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transform scale-x-0 animate-scale-x"
                aria-hidden="true"
              ></div>
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-lg sm:text-xl lg:text-2xl text-primary-700 font-medium mb-4 sm:mb-6 text-balance px-2 sm:px-0">
            {heroContent.tagline}
          </p>

          {/* Description */}
          <p
            id="hero-description"
            className="text-base sm:text-lg lg:text-xl text-secondary-600 mb-8 sm:mb-10 max-w-3xl mx-auto leading-relaxed text-balance px-2 sm:px-0"
          >
            {heroContent.description}
          </p>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center mb-12 sm:mb-16 px-4 sm:px-0">
            <Link
              href="/contact"
              className="btn-primary px-6 sm:px-8 py-4 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto text-center inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-describedby="hero-description"
            >
              Get Started Today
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
            <Link
              href="/portfolio"
              className="btn-outline px-6 sm:px-8 py-4 text-base sm:text-lg font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto text-center inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label="View our portfolio of completed projects"
            >
              View Our Work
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
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-secondary-600 px-4 sm:px-0"
            role="list"
            aria-label="Company highlights"
          >
            <div className="flex items-center gap-2 min-h-[44px]">
              <svg
                className="w-5 h-5 text-green-500 flex-shrink-0"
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
              <span className="text-sm sm:text-base font-medium">
                Professional Quality
              </span>
            </div>
            <div className="flex items-center gap-2 min-h-[44px]">
              <svg
                className="w-5 h-5 text-blue-500 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm sm:text-base font-medium">
                Secure & Reliable
              </span>
            </div>
            <div className="flex items-center gap-2 min-h-[44px]">
              <svg
                className="w-5 h-5 text-purple-500 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm sm:text-base font-medium">
                On-Time Delivery
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-12 lg:h-20 text-white"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
          fill="currentColor"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
          ></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
        </svg>
      </div>
    </section>
  );
}
