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
      companyInfo?.tagline || 'Next-Generation Software Solutions',
    description:
      companyInfo?.description ||
      'We craft intelligent software solutions that drive business transformation. From AI-powered applications to scalable enterprise platforms.',
    logo: companyInfo?.logo?.data
      ? getStrapiMediaUrl(companyInfo.logo.data.attributes.url)
      : null,
  };

  const services = [
    { name: 'AI & Machine Learning', icon: '🤖' },
    { name: 'Web Development', icon: '🌐' },
    { name: 'Mobile Apps', icon: '📱' },
    { name: 'Cloud Solutions', icon: '☁️' },
    { name: 'DevOps', icon: '⚙️' },
    { name: 'Consulting', icon: '💡' }
  ];

  const technologies = [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Java', 'Kotlin', 'Swift', 'AWS', 'Docker'
  ];

  return (
    <section
      className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 overflow-hidden flex items-center"
      aria-labelledby="hero-heading"
      role="banner"
    >
      {/* Premium Mesh Background */}
      <div className="absolute inset-0 gradient-mesh opacity-40"></div>
      
      {/* Premium Animated Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-float animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-1/3 w-72 h-72 bg-gradient-to-br from-emerald-500/30 to-blue-500/30 rounded-full blur-3xl animate-float animation-delay-4000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 pattern-grid opacity-10"></div>

      <div className="relative container-custom py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="text-left">
            {/* Premium Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-sm font-semibold mb-8 backdrop-blur-lg shadow-lg">
              <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 animate-pulse"></span>
              Trusted by 100+ Companies Worldwide
            </div>

            {/* Main Heading */}
            <h1
              id="hero-heading"
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            >
              <span className="block mb-2">Build the</span>
              <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-success-400 bg-clip-text text-transparent">
                Future
              </span>
              <span className="block">of Software</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-neutral-300 mb-10 leading-relaxed max-w-2xl">
              Transform your business with cutting-edge software solutions. We specialize in AI, 
              cloud-native applications, and scalable enterprise systems that drive real results.
            </p>

            {/* Premium CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/contact"
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500/30 inline-flex items-center justify-center"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center">
                  Start Your Project
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
              
              <Link
                href="/portfolio"
                className="group bg-white/15 backdrop-blur-lg border border-white/30 text-white hover:bg-white/25 hover:border-white/40 font-semibold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-white/20 inline-flex items-center justify-center shadow-lg"
              >
                <span className="flex items-center">
                  View Our Work
                  <svg className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Tech Stack */}
            <div>
              <p className="text-neutral-400 text-sm mb-4 font-medium">Powered by cutting-edge technologies:</p>
              <div className="flex flex-wrap gap-3">
                {technologies.map((tech, index) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg text-neutral-300 text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-105"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Services Grid */}
          <div className="relative">
            {/* Services Grid */}
            <div className="grid grid-cols-2 gap-6">
              {services.map((service, index) => (
                <div
                  key={service.name}
                  className="group relative p-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl hover:bg-white/15 hover:border-white/30 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 shadow-lg"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-blue-300 transition-colors duration-300">
                    {service.name}
                  </h3>
                  <div className="w-full h-1 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-2xl backdrop-blur-sm border border-white/10 flex items-center justify-center animate-float">
              <svg className="w-8 h-8 text-primary-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            
            <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-gradient-to-br from-success-500/20 to-primary-500/20 rounded-2xl backdrop-blur-sm border border-white/10 flex items-center justify-center animate-float animation-delay-2000">
              <svg className="w-10 h-10 text-success-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Premium Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '100+', label: 'Projects Delivered', color: 'from-blue-400 to-blue-600' },
            { number: '50+', label: 'Happy Clients', color: 'from-purple-400 to-purple-600' },
            { number: '5+', label: 'Years Experience', color: 'from-pink-400 to-pink-600' },
            { number: '24/7', label: 'Support Available', color: 'from-emerald-400 to-emerald-600' }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center group">
              <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}>
                {stat.number}
              </div>
              <div className="text-slate-300 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
        <p className="text-white/40 text-xs mt-2 text-center">Scroll to explore</p>
      </div>
    </section>
  );
}
