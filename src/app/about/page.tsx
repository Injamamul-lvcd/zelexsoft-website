import { Metadata } from 'next';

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

const teamMembers = [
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

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              About Zelexsoft
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              We are a passionate team of software developers, designers, and
              strategists dedicated to creating innovative solutions that drive
              business success.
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
          {teamMembers.map(member => (
            <div key={member.id} className="card text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">
                  {member.name
                    .split(' ')
                    .map(n => n[0])
                    .join('')}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-secondary-900 mb-1">
                {member.name}
              </h3>
              <p className="text-primary-600 font-medium mb-3">{member.role}</p>
              <p className="text-sm text-secondary-600 mb-4">{member.bio}</p>

              {/* Expertise */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-1 justify-center">
                  {member.expertise.slice(0, 2).map(skill => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {member.expertise.length > 2 && (
                  <p className="text-xs text-secondary-500 mt-1">
                    +{member.expertise.length - 2} more skills
                  </p>
                )}
              </div>

              {/* Social Links */}
              <div className="flex justify-center space-x-3">
                {member.socialLinks.map(link => (
                  <a
                    key={link.platform}
                    href={link.url}
                    className="text-secondary-400 hover:text-primary-600 transition-colors"
                    aria-label={`${member.name} on ${link.platform}`}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          ))}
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
