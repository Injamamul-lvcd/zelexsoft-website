import { Metadata } from 'next';
import CareersSection from '@/components/CareersSection';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Careers - Join Our Team | Zelexsoft',
  description:
    'Join Zelexsoft and build your career with a team of passionate developers, designers, and innovators. Explore our current job openings and benefits.',
  keywords: [
    'careers',
    'jobs',
    'software developer jobs',
    'remote work',
    'tech careers',
    'join our team',
  ],
  openGraph: {
    title: 'Careers - Join Our Team | Zelexsoft',
    description:
      'Join Zelexsoft and build your career with a team of passionate developers, designers, and innovators.',
    type: 'website',
  },
};

export default function CareersPage() {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Zelexsoft',
      url: 'https://zelexsoft.com',
      logo: 'https://zelexsoft.com/logo.png',
      description: 'Professional software development services',
      jobPosting: [
        {
          '@type': 'JobPosting',
          title: 'Senior Full-Stack Developer',
          description: 'Join our team to build cutting-edge web applications using modern technologies.',
          employmentType: 'FULL_TIME',
          hiringOrganization: {
            '@type': 'Organization',
            name: 'Zelexsoft',
          },
          jobLocation: {
            '@type': 'Place',
            address: 'Remote / Hybrid',
          },
          qualifications: 'React, Node.js, TypeScript, AWS, 5+ years experience',
        },
      ],
    },
  ];

  return (
    <div>
      <StructuredData data={structuredData} />
      <CareersSection />
    </div>
  );
}