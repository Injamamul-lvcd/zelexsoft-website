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
      title: 'AI/ML Solutions',
      description:
        'Intelligent applications powered by machine learning and artificial intelligence to automate and optimize your business processes.',
      longDescription: '',
      icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
      technologies: { data: [] },
      features: ['Machine Learning', 'Predictive Analytics', 'Automation'],
      slug: 'ai-ml-solutions',
    },
    {
      id: 2,
      title: 'Web & Mobile Development',
      description:
        'Full-stack web applications and cross-platform mobile apps using React, Next.js, React Native, and modern frameworks.',
      longDescription: '',
      icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
      technologies: { data: [] },
      features: ['React/Next.js', 'React Native', 'Progressive Web Apps'],
      slug: 'web-mobile-development',
    },
    {
      id: 3,
      title: 'Enterprise Solutions',
      description:
        'Scalable enterprise applications built with Java, Python, Node.js, and cloud-native architectures for large-scale operations.',
      longDescription: '',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
      technologies: { data: [] },
      features: ['Java/Spring', 'Python/Django', 'Microservices'],
      slug: 'enterprise-solutions',
    },
    {
      id: 4,
      title: 'Data Solutions',
      description:
        'Comprehensive data analytics, visualization, and business intelligence solutions to drive data-driven decision making.',
      longDescription: '',
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
      technologies: { data: [] },
      features: ['Data Analytics', 'Business Intelligence', 'Visualization'],
      slug: 'data-solutions',
    },
  ];

  const servicesToDisplay =
    displayServices.length > 0 ? displayServices : fallbackServices;

  return (
    <section
      className="py-24 lg:py-32 bg-gradient-to-br from-slate-50 via-blue-50/50 to-purple-50/30 relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      {/* Modern Background Elements */}
      <div className="absolute inset-0 pattern-dots opacity-20"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-accent-500/10 to-success-500/10 rounded-full blur-3xl"></div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 px-4 sm:px-0">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-100/80 to-accent-100/80 backdrop-blur-sm border border-primary-200/50 rounded-full mb-8">
            <span className="w-2 h-2 bg-primary-500 rounded-full mr-3 animate-pulse"></span>
            <span className="text-primary-700 font-semibold text-sm uppercase tracking-wider">Our Expertise</span>
          </div>
          <h2
            id="services-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-8 leading-tight"
          >
            <span className="block mb-2">Next-Generation</span>
            <span className="bg-gradient-to-r from-primary-600 via-accent-600 to-success-600 bg-clip-text text-transparent">
              Software Solutions
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
            We craft intelligent software that drives business transformation. From AI-powered 
            applications to scalable cloud platforms, we turn complex challenges into elegant solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {servicesToDisplay.map((service, index) => (
            <ServiceCard
              key={service.slug || index}
              service={service}
              featured={index === 0} // Make first service (AI/ML) featured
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

        {/* Technology Stack Section */}
        <div className="mt-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">
              Powered by Modern Technology
            </h3>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              We leverage cutting-edge technologies and frameworks to build robust, scalable solutions
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: 'React', color: 'from-blue-500 to-cyan-500', icon: '⚛️' },
              { name: 'Next.js', color: 'from-neutral-800 to-neutral-900', icon: '▲' },
              { name: 'Node.js', color: 'from-green-500 to-green-600', icon: '🟢' },
              { name: 'Python', color: 'from-yellow-500 to-blue-500', icon: '🐍' },
              { name: 'Java', color: 'from-orange-500 to-red-500', icon: '☕' },
              { name: 'AI/ML', color: 'from-purple-500 to-pink-500', icon: '🤖' },
            ].map((tech, index) => (
              <div
                key={tech.name}
                className="group text-center p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 border border-neutral-200/60 hover:border-primary-200"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-14 h-14 mx-auto mb-4 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="text-white text-xl relative z-10">{tech.icon}</span>
                </div>
                <h4 className="font-bold text-neutral-900 group-hover:text-primary-600 transition-colors duration-300">
                  {tech.name}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section - Premium Dark Theme */}
        <div className="mt-20 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 rounded-3xl p-8 lg:p-12 mx-4 sm:mx-0 relative overflow-hidden shadow-2xl">
          {/* Background Elements */}
          <div className="absolute inset-0 pattern-grid opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Why Choose Zelexsoft?
              </h3>
              <p className="text-lg text-slate-200 mb-8 leading-relaxed">
                We combine cutting-edge technology with deep business understanding to 
                deliver solutions that drive real results for your organization.
              </p>
              <div className="space-y-4">
                {[
                  { icon: '🚀', title: 'Expert Development Team', desc: 'Skilled professionals with years of experience in modern technologies' },
                  { icon: '⚡', title: 'Agile Development Process', desc: 'Fast, iterative development with regular feedback and transparency' },
                  { icon: '🛡️', title: '24/7 Support & Maintenance', desc: 'Continuous support to keep your systems running smoothly' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 p-5 bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 hover:bg-white/25 hover:border-white/40 transition-all duration-300 group shadow-lg">
                    <div className="text-2xl group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">{item.title}</h4>
                      <p className="text-slate-200 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center lg:text-right">
              <div className="grid grid-cols-1 gap-6">
                {[
                  { number: '100+', label: 'Projects Completed', icon: '📊', color: 'from-blue-400 to-blue-600' },
                  { number: '50+', label: 'Happy Clients', icon: '🏆', color: 'from-purple-400 to-purple-600' },
                  { number: '24/7', label: 'Support Available', icon: '🔧', color: 'from-pink-400 to-pink-600' },
                ].map((stat, index) => (
                  <div key={index} className="p-6 bg-white/20 backdrop-blur-lg rounded-3xl border border-white/30 hover:bg-white/25 hover:border-white/40 transition-all duration-500 group hover:scale-105 shadow-lg">
                    <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                    <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}>
                      {stat.number}
                    </div>
                    <div className="text-slate-200 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
