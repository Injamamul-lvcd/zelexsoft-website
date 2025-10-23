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
      className="relative min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-accent-900 overflow-hidden flex items-center"
      aria-labelledby="hero-heading"
      role="banner"
    >
      {/* Animated Background Gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary-500/30 to-accent-500/30 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-gradient-to-br from-accent-500/30 to-success-500/30 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-br from-success-500/30 to-primary-500/30 rounded-full mix-blend-multiply filter blur-xl animate-float animation-delay-4000"></div>
      </div>

      {/* Tech Grid Pattern */}
      <div className="absolute inset-0 pattern-grid opacity-20"></div>
      
      {/* Floating Tech Icons */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 text-primary-400/20 animate-float">
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div className="absolute top-32 right-20 text-accent-400/20 animate-float animation-delay-2000">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
          </svg>
        </div>
        <div className="absolute bottom-32 left-1/4 text-success-400/20 animate-float animation-delay-4000">
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
      </div>

      <div className="relative container-custom py-20 lg:py-32">
        <div className="text-center max-w-5xl mx-auto">
          {/* Logo */}
          {heroContent.logo && (
            <div className="mb-8 flex justify-center">
              <div className="relative w-24 h-24 lg:w-32 lg:h-32 p-4 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 glow-primary">
                <Image
                  src={heroContent.logo}
                  alt={`${heroContent.companyName} logo`}
                  fill
                  className="object-contain p-2"
                  priority
                />
              </div>
            </div>
          )}

          {/* Main Heading */}
          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 sm:mb-8 leading-tight px-2 sm:px-0"
          >
            <span className="block mb-2">Transform Ideas Into</span>
            <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-success-400 bg-clip-text text-transparent animate-gradient relative">
              Digital Reality
              <div
                className="absolute -bottom-4 left-0 right-0 h-2 bg-gradient-to-r from-primary-400 via-accent-400 to-success-400 rounded-full transform scale-x-0 animate-scale-x glow-primary"
                aria-hidden="true"
              ></div>
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-xl sm:text-2xl lg:text-3xl text-primary-200 font-semibold mb-6 sm:mb-8 text-balance px-2 sm:px-0">
            AI/ML • Web • Mobile • Enterprise Solutions
          </p>

          {/* Description */}
          <p
            id="hero-description"
            className="text-lg sm:text-xl lg:text-2xl text-white/80 mb-10 sm:mb-12 max-w-4xl mx-auto leading-relaxed text-balance px-2 sm:px-0"
          >
            We build cutting-edge software solutions using the latest technologies. 
            From AI-powered applications to scalable web platforms and mobile apps.
          </p>

          {/* Tech Stack Showcase */}
          <div className="mb-10 sm:mb-12">
            <p className="text-primary-300 text-sm sm:text-base mb-4 font-medium">Powered by modern technologies:</p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 px-4 sm:px-0">
              {['React', 'Next.js', 'Node.js', 'Python', 'Java', 'Kotlin', 'Swift', 'AI/ML'].map((tech, index) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-white/10 backdrop-blur-lg rounded-full text-white/90 text-sm font-medium border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center mb-12 sm:mb-16 px-4 sm:px-0">
            <Link
              href="/contact"
              className="group relative px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl font-bold text-white bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl shadow-2xl hover:shadow-primary-500/25 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 w-full sm:w-auto text-center inline-flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-primary-500/50 glow-primary overflow-hidden"
              aria-describedby="hero-description"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative z-10 flex items-center">
                Start Your Project
                <svg
                  className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform duration-300"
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
            <Link
              href="/portfolio"
              className="group px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl font-bold text-white border-2 border-white/30 rounded-2xl backdrop-blur-lg bg-white/10 hover:bg-white/20 hover:border-white/50 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto text-center inline-flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-white/30"
              aria-label="View our portfolio of completed projects"
            >
              <span className="flex items-center">
                View Our Work
                <svg
                  className="w-6 h-6 ml-3 group-hover:scale-110 transition-transform duration-300"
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
              </span>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto px-4 sm:px-0"
            role="list"
            aria-label="Company highlights"
          >
            <div className="glass-card text-center group hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-success-400 to-success-600 rounded-2xl flex items-center justify-center glow-success group-hover:animate-pulse">
                <svg
                  className="w-8 h-8 text-white"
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
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Professional Quality</h3>
              <p className="text-white/70 text-sm">Enterprise-grade solutions</p>
            </div>
            
            <div className="glass-card text-center group hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center glow-primary group-hover:animate-pulse">
                <svg
                  className="w-8 h-8 text-white"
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
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Secure & Scalable</h3>
              <p className="text-white/70 text-sm">Built for growth</p>
            </div>
            
            <div className="glass-card text-center group hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent-400 to-accent-600 rounded-2xl flex items-center justify-center glow-accent group-hover:animate-pulse">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Fast Delivery</h3>
              <p className="text-white/70 text-sm">Agile development</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
        <p className="text-white/60 text-xs mt-2 text-center">Scroll to explore</p>
      </div>
    </section>
  );
}
