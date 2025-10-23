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
      className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-primary-50 relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-30"></div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20 px-4 sm:px-0">
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-primary-100 to-accent-100 rounded-full mb-6">
            <span className="text-primary-700 font-semibold text-sm uppercase tracking-wider">Our Expertise</span>
          </div>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-secondary-900 mb-6 leading-tight"
          >
            <span className="block">Comprehensive</span>
            <span className="bg-gradient-to-r from-primary-600 via-accent-600 to-success-600 bg-clip-text text-transparent">
              Tech Solutions
            </span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-secondary-600 max-w-4xl mx-auto leading-relaxed">
            From AI-powered applications to scalable enterprise solutions, we deliver 
            cutting-edge technology that transforms your business vision into reality.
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
        <div className="mt-16 sm:mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary-900 mb-4">
              Powered by Modern Technology
            </h3>
            <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
              We leverage the latest technologies and frameworks to build robust, scalable solutions
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
            {[
              { name: 'React', color: 'from-blue-500 to-cyan-500' },
              { name: 'Next.js', color: 'from-gray-800 to-gray-900' },
              { name: 'Node.js', color: 'from-green-500 to-green-600' },
              { name: 'Python', color: 'from-yellow-500 to-blue-500' },
              { name: 'Java', color: 'from-orange-500 to-red-500' },
              { name: 'AI/ML', color: 'from-purple-500 to-pink-500' },
            ].map((tech, index) => (
              <div
                key={tech.name}
                className="group text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white font-bold text-lg">{tech.name.charAt(0)}</span>
                </div>
                <h4 className="font-bold text-secondary-900 group-hover:text-primary-600 transition-colors duration-300">
                  {tech.name}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-16 sm:mt-20 bg-gradient-to-br from-primary-900 via-accent-900 to-secondary-900 rounded-3xl p-8 sm:p-12 lg:p-16 mx-4 sm:mx-0 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 pattern-grid opacity-10"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
                Why Choose Zelexsoft?
              </h3>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                We combine cutting-edge technology with deep business understanding to 
                deliver solutions that drive real results for your organization.
              </p>
              <div className="space-y-4">
                {[
                  { icon: '🚀', title: 'Expert Development Team', desc: 'Skilled professionals with years of experience' },
                  { icon: '⚡', title: 'Agile Development Process', desc: 'Fast, iterative development with regular feedback' },
                  { icon: '🛡️', title: '24/7 Support & Maintenance', desc: 'Continuous support to keep your systems running' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20">
                    <div className="text-2xl">{item.icon}</div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-white/70 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center lg:text-right">
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
                {[
                  { number: '100+', label: 'Projects Completed', icon: '📊' },
                  { number: '5+', label: 'Years Experience', icon: '🏆' },
                  { number: '24/7', label: 'Support Available', icon: '🔧' },
                ].map((stat, index) => (
                  <div key={index} className="glass-card text-center group hover:scale-105 transition-all duration-300">
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent mb-2">
                      {stat.number}
                    </div>
                    <div className="text-white/80 font-medium">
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
