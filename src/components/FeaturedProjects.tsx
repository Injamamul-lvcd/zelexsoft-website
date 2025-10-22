'use client';

import { Project } from '@/types/strapi';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { LazyProjectCard } from '@/components/LazySection';
import Link from 'next/link';
import { useState, useMemo } from 'react';

interface FeaturedProjectsProps {
  projects: Project[];
  showAll?: boolean;
}

export default function FeaturedProjects({
  projects,
  showAll = false,
}: FeaturedProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'title'>('newest');

  // Fallback projects if Strapi data is not available
  const fallbackProjects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description:
        'A modern e-commerce platform built with Next.js and Stripe integration for seamless online shopping experience.',
      longDescription:
        'A comprehensive e-commerce solution featuring product catalog, shopping cart, secure payment processing, order management, and admin dashboard. Built with modern technologies for optimal performance and user experience.',
      image: { data: null },
      gallery: { data: [] },
      technologies: {
        data: [
          {
            id: 1,
            attributes: {
              name: 'Next.js',
              slug: 'nextjs',
              color: '#000000',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 2,
            attributes: {
              name: 'TypeScript',
              slug: 'typescript',
              color: '#3178C6',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 3,
            attributes: {
              name: 'Stripe',
              slug: 'stripe',
              color: '#635BFF',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 4,
            attributes: {
              name: 'PostgreSQL',
              slug: 'postgresql',
              color: '#336791',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
        ],
      },
      category: {
        data: {
          id: 1,
          attributes: {
            name: 'Web Application',
            slug: 'web-app',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      },
      outcomes: [
        'Increased online sales by 150%',
        'Reduced cart abandonment by 30%',
        'Improved user experience with 4.8/5 rating',
      ],
      projectUrl: 'https://example.com',
      slug: 'ecommerce-platform',
      featured: true,
      createdAt: '2024-01-01',
    },
    {
      id: 2,
      title: 'Mobile Banking App',
      description:
        'Secure mobile banking application with biometric authentication and real-time transaction monitoring.',
      longDescription:
        'A comprehensive mobile banking solution with advanced security features, real-time notifications, budget tracking, and seamless money transfers. Designed with user experience and security as top priorities.',
      image: { data: null },
      gallery: { data: [] },
      technologies: {
        data: [
          {
            id: 5,
            attributes: {
              name: 'React Native',
              slug: 'react-native',
              color: '#61DAFB',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 6,
            attributes: {
              name: 'Node.js',
              slug: 'nodejs',
              color: '#339933',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 7,
            attributes: {
              name: 'MongoDB',
              slug: 'mongodb',
              color: '#47A248',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 8,
            attributes: {
              name: 'AWS',
              slug: 'aws',
              color: '#FF9900',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
        ],
      },
      category: {
        data: {
          id: 2,
          attributes: {
            name: 'Mobile App',
            slug: 'mobile-app',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      },
      outcomes: [
        'Processed $10M+ in transactions',
        '99.9% uptime achieved',
        'Bank-grade security implemented',
      ],
      slug: 'mobile-banking-app',
      featured: true,
      createdAt: '2024-01-02',
    },
    {
      id: 3,
      title: 'Enterprise CRM System',
      description:
        'Custom CRM system for managing customer relationships, sales pipeline, and business analytics.',
      longDescription:
        'A powerful enterprise CRM solution with advanced analytics, automated workflows, customer segmentation, and comprehensive reporting. Designed to scale with growing businesses.',
      image: { data: null },
      gallery: { data: [] },
      technologies: {
        data: [
          {
            id: 9,
            attributes: {
              name: 'React',
              slug: 'react',
              color: '#61DAFB',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 10,
            attributes: {
              name: 'Python',
              slug: 'python',
              color: '#3776AB',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 11,
            attributes: {
              name: 'Django',
              slug: 'django',
              color: '#092E20',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 12,
            attributes: {
              name: 'Redis',
              slug: 'redis',
              color: '#DC382D',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
        ],
      },
      category: {
        data: {
          id: 3,
          attributes: {
            name: 'Enterprise Software',
            slug: 'enterprise',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      },
      outcomes: [
        'Improved sales efficiency by 40%',
        'Reduced customer response time by 60%',
        'Automated 80% of routine tasks',
      ],
      slug: 'enterprise-crm-system',
      featured: false,
      createdAt: '2024-01-03',
    },
  ];

  const projectsToDisplay = projects.length > 0 ? projects : fallbackProjects;

  // Get unique categories
  const categories = useMemo(() => {
    const cats = projectsToDisplay
      .map(project => project.category?.data?.attributes)
      .filter(Boolean)
      .reduce(
        (acc, cat) => {
          if (cat && !acc.find(c => c.slug === cat.slug)) {
            acc.push(cat);
          }
          return acc;
        },
        [] as Array<{ name: string; slug: string }>
      );

    return [{ name: 'All Projects', slug: 'all' }, ...cats];
  }, [projectsToDisplay]);

  // Filter and sort projects
  const filteredAndSortedProjects = useMemo(() => {
    let filtered = projectsToDisplay;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(
        project => project.category?.data?.attributes?.slug === selectedCategory
      );
    }

    // Show only featured projects for homepage, or limit to 6 if not showing all
    if (!showAll) {
      filtered = filtered.filter(project => project.featured).slice(0, 3);
    } else {
      filtered = filtered.slice(0, 6);
    }

    // Sort projects
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return (
            new Date(b.createdAt || '').getTime() -
            new Date(a.createdAt || '').getTime()
          );
        case 'oldest':
          return (
            new Date(a.createdAt || '').getTime() -
            new Date(b.createdAt || '').getTime()
          );
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return filtered;
  }, [projectsToDisplay, selectedCategory, sortBy, showAll]);

  const handleViewDetails = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section
      className="py-16 lg:py-24 bg-gradient-to-br from-secondary-50 to-primary-50"
      aria-labelledby="projects-heading"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2
            id="projects-heading"
            className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-4"
          >
            {showAll ? 'Our Portfolio' : 'Featured Projects'}
          </h2>
          <p className="text-lg text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            {showAll
              ? 'Explore our diverse portfolio of successful projects across various industries and technologies.'
              : 'Discover some of our most successful projects that showcase our expertise and commitment to excellence.'}
          </p>
        </div>

        {/* Filters and Sorting - Only show on portfolio page */}
        {showAll && (
          <div
            className="flex flex-col lg:flex-row gap-4 mb-8 p-4 bg-white rounded-lg shadow-sm"
            role="region"
            aria-label="Project filters"
          >
            {/* Category Filter */}
            <div className="flex-1">
              <label
                htmlFor="category-filter"
                className="block text-sm font-medium text-secondary-700 mb-2"
              >
                Filter by Category
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-secondary-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 min-h-[44px]"
                aria-label="Filter projects by category"
              >
                {categories.map(category => (
                  <option key={category.slug} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Options */}
            <div className="flex-1">
              <label
                htmlFor="sort-filter"
                className="block text-sm font-medium text-secondary-700 mb-2"
              >
                Sort by
              </label>
              <select
                id="sort-filter"
                value={sortBy}
                onChange={e =>
                  setSortBy(e.target.value as 'newest' | 'oldest' | 'title')
                }
                className="w-full px-3 py-2 border border-secondary-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 min-h-[44px]"
                aria-label="Sort projects"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Alphabetical</option>
              </select>
            </div>
          </div>
        )}

        {/* Projects Grid */}
        {filteredAndSortedProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredAndSortedProjects.map((project, index) => (
              <LazyProjectCard key={project.slug || index}>
                <ProjectCard
                  project={project}
                  featured={project.featured}
                  onViewDetails={handleViewDetails}
                />
              </LazyProjectCard>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg
              className="w-16 h-16 text-secondary-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
            <h3 className="text-xl font-semibold text-secondary-700 mb-2">
              No projects found
            </h3>
            <p className="text-secondary-500">
              Try adjusting your filters or check back later.
            </p>
          </div>
        )}

        {/* Call to Action - Only show on homepage */}
        {!showAll && filteredAndSortedProjects.length > 0 && (
          <div className="text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center btn-primary px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label="View all Zelexsoft projects"
            >
              View All Projects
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

        {/* Stats Section */}
        <div
          className="mt-16 bg-white rounded-2xl p-8 lg:p-12 shadow-lg"
          role="region"
          aria-label="Company statistics"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div
                className="text-4xl font-bold text-primary-600 mb-2"
                aria-label="50 plus"
              >
                50+
              </div>
              <div className="text-secondary-600 font-medium">
                Projects Completed
              </div>
            </div>
            <div>
              <div
                className="text-4xl font-bold text-primary-600 mb-2"
                aria-label="98 percent"
              >
                98%
              </div>
              <div className="text-secondary-600 font-medium">
                Client Satisfaction
              </div>
            </div>
            <div>
              <div
                className="text-4xl font-bold text-primary-600 mb-2"
                aria-label="24 hours 7 days"
              >
                24/7
              </div>
              <div className="text-secondary-600 font-medium">
                Support Available
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
