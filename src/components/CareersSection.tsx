'use client';

import Link from 'next/link';

const jobOpenings = [
  {
    id: 1,
    title: 'Senior Full-Stack Developer',
    department: 'Engineering',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '5+ years',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
    description: 'Join our team to build cutting-edge web applications using modern technologies.',
  },
  {
    id: 2,
    title: 'Mobile App Developer',
    department: 'Engineering',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '3+ years',
    skills: ['React Native', 'Flutter', 'iOS', 'Android'],
    description: 'Create amazing mobile experiences for iOS and Android platforms.',
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '3+ years',
    skills: ['Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research'],
    description: 'Design intuitive and beautiful user interfaces that delight our users.',
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '4+ years',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    description: 'Build and maintain scalable infrastructure for our growing applications.',
  },
];

const benefits = [
  {
    icon: '💰',
    title: 'Competitive Salary',
    description: 'Market-leading compensation packages with performance bonuses',
  },
  {
    icon: '🏠',
    title: 'Remote Work',
    description: 'Flexible work arrangements with optional office access',
  },
  {
    icon: '📚',
    title: 'Learning & Development',
    description: 'Annual learning budget and conference attendance opportunities',
  },
  {
    icon: '🏥',
    title: 'Health Benefits',
    description: 'Comprehensive health, dental, and vision insurance coverage',
  },
  {
    icon: '🌴',
    title: 'Unlimited PTO',
    description: 'Take the time you need to recharge and maintain work-life balance',
  },
  {
    icon: '🚀',
    title: 'Growth Opportunities',
    description: 'Clear career progression paths and leadership development programs',
  },
];

export default function CareersSection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pattern-dots opacity-20"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-accent-500/10 to-emerald-500/10 rounded-full blur-3xl"></div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-100/80 to-accent-100/80 backdrop-blur-sm border border-primary-200/50 rounded-full mb-8">
            <span className="w-2 h-2 bg-primary-500 rounded-full mr-3 animate-pulse"></span>
            <span className="text-primary-700 font-semibold text-sm uppercase tracking-wider">Join Our Team</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-8 leading-tight">
            <span className="block mb-2">Build Your Career</span>
            <span className="bg-gradient-to-r from-primary-600 via-accent-600 to-emerald-600 bg-clip-text text-transparent">
              With Innovation
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
            Join a team of passionate developers, designers, and innovators who are shaping the future of software development.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-neutral-900 text-center mb-12">Why Work With Us?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="group p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg border border-neutral-200/60 hover:shadow-2xl hover:-translate-y-2 hover:border-primary-200 transition-all duration-500"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h4 className="text-lg font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                  {benefit.title}
                </h4>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Job Openings */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-neutral-900 text-center mb-12">Current Openings</h3>
          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <div
                key={job.id}
                className="group p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg border border-neutral-200/60 hover:shadow-2xl hover:-translate-y-1 hover:border-primary-200 transition-all duration-500"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <h4 className="text-xl font-bold text-neutral-900 group-hover:text-primary-600 transition-colors duration-300">
                        {job.title}
                      </h4>
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                        {job.department}
                      </span>
                    </div>
                    
                    <p className="text-neutral-600 mb-4 leading-relaxed">
                      {job.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-neutral-500 mb-4">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {job.location}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {job.type}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {job.experience}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-lg text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    <Link
                      href="/contact"
                      className="btn-primary group/btn"
                    >
                      <span className="flex items-center">
                        Apply Now
                        <svg className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="p-12 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 rounded-3xl shadow-2xl relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 pattern-grid opacity-10"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-4">
                Don't See Your Role?
              </h3>
              <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
                We're always looking for talented individuals to join our team. Send us your resume and let's talk!
              </p>
              <Link
                href="/contact"
                className="btn-primary group"
              >
                <span className="flex items-center">
                  Send Your Resume
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}