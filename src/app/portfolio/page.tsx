import { Metadata } from 'next';
import { getProjects, getFeaturedProjects } from '@/lib/strapi';
import { Project } from '@/types/strapi';
import PortfolioClient from './PortfolioClient';
import StructuredData from '@/components/StructuredData';
import { generatePageMetadata, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title: 'Portfolio',
  description:
    'Explore our portfolio of successful software development projects including web applications, mobile apps, and enterprise solutions.',
  keywords: [
    'portfolio',
    'software projects',
    'web applications',
    'mobile apps',
    'case studies',
  ],
  path: '/portfolio',
});

// Fallback projects data in case Strapi is unavailable
const fallbackProjects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A comprehensive e-commerce solution with advanced inventory management and analytics.',
    longDescription:
      'Built a scalable e-commerce platform that handles thousands of transactions daily. Features include real-time inventory tracking, advanced analytics dashboard, and seamless payment integration.',
    category: {
      data: {
        id: 1,
        attributes: {
          name: 'Web Application',
          slug: 'web-application',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      },
    },
    technologies: {
      data: [
        {
          id: 1,
          attributes: {
            name: 'Next.js',
            slug: 'nextjs',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 2,
          attributes: {
            name: 'TypeScript',
            slug: 'typescript',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 3,
          attributes: {
            name: 'PostgreSQL',
            slug: 'postgresql',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 4,
          attributes: {
            name: 'Stripe',
            slug: 'stripe',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 5,
          attributes: {
            name: 'Redis',
            slug: 'redis',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      ],
    },
    outcomes: [
      '300% increase in conversion rate',
      '50% reduction in page load time',
      '99.9% uptime achieved',
    ],
    featured: true,
    slug: 'ecommerce-platform',
    image: { data: null },
    gallery: { data: [] },
    projectUrl: undefined,
    createdAt: '2024-01-01',
  },
  {
    id: 2,
    title: 'Healthcare Mobile App',
    description:
      'Patient management system with telemedicine capabilities and secure messaging.',
    longDescription:
      'Developed a HIPAA-compliant mobile application that connects patients with healthcare providers. Includes appointment scheduling, secure messaging, and video consultations.',
    category: {
      data: {
        id: 2,
        attributes: {
          name: 'Mobile Application',
          slug: 'mobile-application',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      },
    },
    technologies: {
      data: [
        {
          id: 6,
          attributes: {
            name: 'React Native',
            slug: 'react-native',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 7,
          attributes: {
            name: 'Node.js',
            slug: 'nodejs',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 8,
          attributes: {
            name: 'MongoDB',
            slug: 'mongodb',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 9,
          attributes: {
            name: 'WebRTC',
            slug: 'webrtc',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
        {
          id: 10,
          attributes: {
            name: 'AWS',
            slug: 'aws',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      ],
    },
    outcomes: [
      '10,000+ active users',
      '95% user satisfaction rate',
      'HIPAA compliance achieved',
    ],
    featured: true,
    slug: 'healthcare-mobile-app',
    image: { data: null },
    gallery: { data: [] },
    projectUrl: undefined,
    createdAt: '2024-01-02',
  },
  // Additional fallback projects with proper Strapi structure...
];

export default async function PortfolioPage() {
  let projects: Project[] = [];
  let featuredProjects: Project[] = [];

  try {
    const [allProjects, featured] = await Promise.all([
      getProjects(),
      getFeaturedProjects(),
    ]);

    projects = Array.isArray(allProjects) ? allProjects : fallbackProjects;
    featuredProjects = Array.isArray(featured)
      ? featured
      : fallbackProjects.filter(p => p.featured);
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    projects = fallbackProjects;
    featuredProjects = fallbackProjects.filter(p => p.featured);
  }

  // Ensure we have projects to display
  if (!projects || projects.length === 0) {
    projects = fallbackProjects;
    featuredProjects = fallbackProjects.filter(p => p.featured);
  }

  // Generate structured data
  const structuredData = [
    generateBreadcrumbSchema([
      { name: 'Home', url: 'https://zelexsoft.com' },
      { name: 'Portfolio', url: 'https://zelexsoft.com/portfolio' },
    ]),
  ];

  return (
    <>
      <StructuredData data={structuredData} />
      <PortfolioClient
        projects={projects}
        featuredProjects={featuredProjects}
      />
    </>
  );
}
