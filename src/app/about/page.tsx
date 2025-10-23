import { Metadata } from 'next';
import { getAboutPageData } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'About Us - Zelexsoft',
  description:
    "Learn about Zelexsoft's mission, values, and the experienced team behind our innovative software solutions.",
  openGraph: {
    title: 'About Us - Zelexsoft',
    description:
      "Learn about Zelexsoft's mission, values, and the experienced team behind our innovative software solutions.",
  },
};

const fallbackTeamMembers = [
  {
    id: 1,
    name: 'Alex Johnson',
    role: 'Founder & CEO',
    bio: 'With over 15 years of experience in software development and business strategy, Alex leads our vision of delivering exceptional software solutions.',
    expertise: [
      'Strategic Planning',
      'Software Architecture',
      'Team Leadership',
      'Business Development',
    ],
    socialLinks: [
      { platform: 'LinkedIn', url: '#' },
      { platform: 'Twitter', url: '#' },
    ],
    order: 1,
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'CTO & Lead Developer',
    bio: 'Sarah brings deep technical expertise in modern web technologies and leads our development team in creating scalable, performant applications.',
    expertise: [
      'Full-Stack Development',
      'Cloud Architecture',
      'DevOps',
      'Technical Leadership',
    ],
    socialLinks: [
      { platform: 'LinkedIn', url: '#' },
      { platform: 'GitHub', url: '#' },
    ],
    order: 2,
  },
  {
    id: 3,
    name: 'Michael Rodriguez',
    role: 'Senior Mobile Developer',
    bio: 'Michael specializes in creating exceptional mobile experiences across iOS and Android platforms, with a focus on performance and user experience.',
    expertise: [
      'React Native',
      'iOS Development',
      'Android Development',
      'Mobile UX',
    ],
    socialLinks: [
      { platform: 'LinkedIn', url: '#' },
      { platform: 'GitHub', url: '#' },
    ],
    order: 3,
  },
  {
    id: 4,
    name: 'Emily Davis',
    role: 'UI/UX Designer',
    bio: 'Emily creates intuitive and beautiful user interfaces that enhance user experience and drive engagement across all our projects.',
    expertise: ['UI Design', 'UX Research', 'Prototyping', 'Design Systems'],
    socialLinks: [
      { platform: 'LinkedIn', url: '#' },
      { platform: 'Dribbble', url: '#' },
    ],
    order: 4,
  },
];

const values = [
  {
    title: 'Innovation',
    description:
      'We stay at the forefront of technology, continuously learning and adopting new tools and methodologies to deliver cutting-edge solutions.',
    icon: (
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
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
  },
  {
    title: 'Quality',
    description:
      'We maintain the highest standards in code quality, testing, and documentation to ensure reliable and maintainable solutions.',
    icon: (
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
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: 'Collaboration',
    description:
      'We work closely with our clients as partners, ensuring transparent communication and alignment throughout the development process.',
    icon: (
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
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
  },
  {
    title: 'Growth',
    description:
      "We are committed to continuous learning and improvement, both for our team and our clients' businesses.",
    icon: (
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
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    ),
  },
];

export default async function AboutPage() {
  const { teamMembers, companyInfo } = await getAboutPageData();
  
  // Use Strapi data if available, otherwise fallback to static data
  const displayTeamMembers = teamMembers && teamMembers.length > 0 ? teamMembers : fallbackTeamMembers;
  return (
    <div className="bg-white">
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
              <span className="text-primary-700 font-semibold text-sm uppercase tracking-wider">About Us</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-neutral-900 mb-8 leading-tight">
              <span className="block mb-2">Building the</span>
              <span className="bg-gradient-to-r from-primary-600 via-accent-600 to-success-600 bg-clip-text text-transparent">
                Future Together
              </span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed">
              We are a passionate team of software developers, designers, and
              strategists dedicated to creating innovative solutions that drive
              business success through cutting-edge technology.
            </p>
          </div>
        </div>
      </div>

      {/* Company Story */}
      <div className="container-custom py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-secondary-900 mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-lg text-secondary-600">
              <p>
                Founded in 2018, Zelexsoft began with a simple mission: to help
                businesses leverage technology to achieve their goals. What
                started as a small team of passionate developers has grown into
                a full-service software development company.
              </p>
              <p>
                Over the years, we&apos;ve had the privilege of working with
                startups, established businesses, and enterprise clients across
                various industries. Each project has taught us valuable lessons
                and helped us refine our approach to software development.
              </p>
              <p>
                Today, we continue to push the boundaries of what&apos;s
                possible with technology, always keeping our clients&apos;
                success at the center of everything we do.
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8 h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-primary-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900">
                Building the Future
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-secondary-50">
        <div className="container-custom py-16 lg:py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape how we work
              with our clients and each other.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(value => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-secondary-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="container-custom py-16 lg:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Our diverse team brings together expertise in development, design,
            and strategy to deliver exceptional results for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayTeamMembers.map(member => {
            // Standard way to get initials
            const getInitials = (name) => {
              if (!name) return 'TM';
              return name
                .split(' ')
                .map(n => n[0])
                .join('')
                .toUpperCase();
            };

            // Handle both array and string formats for skills
            const skills = Array.isArray(member.skills) 
              ? member.skills 
              : (member.expertise ? 
                  (Array.isArray(member.expertise) ? member.expertise : []) 
                  : []
                );

            return (
              <div key={member.id} className="card text-center">
                {/* Avatar or Image */}
                <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                  {member.avatar?.url ? (
                    <img 
                      src={member.avatar.url} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : member.image?.url ? (
                    <img 
                      src={member.image.url} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-primary-600">
                      {getInitials(member.name)}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-semibold text-secondary-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-3">{member.position || member.role}</p>
                <p className="text-sm text-secondary-600 mb-4">{member.bio || member.description}</p>

                {/* Skills/Expertise */}
                {skills.length > 0 && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1 justify-center">
                      {skills.slice(0, 2).map((skill, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs"
                        >
                          {typeof skill === 'string' ? skill : skill.name}
                        </span>
                      ))}
                    </div>
                    {skills.length > 2 && (
                      <p className="text-xs text-secondary-500 mt-1">
                        +{skills.length - 2} more skills
                      </p>
                    )}
                  </div>
                )}

                {/* Social Links */}
                {member.socialLinks && member.socialLinks.length > 0 && (
                  <div className="flex justify-center space-x-3">
                    {member.socialLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-secondary-400 hover:text-primary-600 transition-colors"
                        aria-label={`${member.name} on ${link.platform}`}
                      >
                        {link.platform === 'LinkedIn' && (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                        )}
                        {link.platform === 'GitHub' && (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                        )}
                        {link.platform === 'Twitter' && (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                          </svg>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-secondary-900">
        <div className="container-custom py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-400 mb-2">
                50+
              </div>
              <div className="text-secondary-300">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-400 mb-2">5+</div>
              <div className="text-secondary-300">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-400 mb-2">
                30+
              </div>
              <div className="text-secondary-300">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-400 mb-2">
                99%
              </div>
              <div className="text-secondary-300">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container-custom py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-secondary-600 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how our team can help bring your software project
            to life.
          </p>
          <button className="btn-primary px-8 py-3 text-lg">
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  );
}
