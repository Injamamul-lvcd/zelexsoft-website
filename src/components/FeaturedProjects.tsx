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
      title: 'AI-Powered Analytics Platform',
      description:
        'Machine learning platform that analyzes business data to provide predictive insights and automated recommendations.',
      longDescription:
        'A comprehensive AI/ML solution featuring data ingestion, real-time analytics, predictive modeling, and automated decision-making. Built with Python, TensorFlow, and modern cloud infrastructure for scalable performance.',
      image: { data: null },
      gallery: { data: [] },
      technologies: {
        data: [
          {
            id: 1,
            attributes: {
              name: 'Python',
              slug: 'python',
              color: '#3776AB',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 2,
            attributes: {
              name: 'TensorFlow',
              slug: 'tensorflow',
              color: '#FF6F00',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 3,
            attributes: {
              name: 'React',
              slug: 'react',
              color: '#61DAFB',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 4,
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
          id: 1,
          attributes: {
            name: 'AI/ML Solution',
            slug: 'ai-ml',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        },
      },
      outcomes: [
        'Improved decision accuracy by 85%',
        'Reduced analysis time by 90%',
        'Generated $2M+ in cost savings',
      ],
      projectUrl: 'https://example.com',
      slug: 'ai-analytics-platform',
      featured: true,
      createdAt: '2024-01-01',
    },
    {
      id: 2,
      title: 'Cross-Platform Mobile App',
      description:
        'React Native application for iOS and Android with real-time features and offline capabilities.',
      longDescription:
        'A feature-rich mobile application built with React Native, featuring real-time messaging, offline data sync, push notifications, and seamless user experience across platforms.',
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
              name: 'Firebase',
              slug: 'firebase',
              color: '#FFCA28',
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
        '500K+ downloads in first year',
        '4.8/5 app store rating',
        '99.9% crash-free sessions',
      ],
      slug: 'cross-platform-mobile-app',
      featured: true,
      createdAt: '2024-01-02',
    },
    {
      id: 3,
      title: 'Enterprise Java Application',
      description:
        'Scalable enterprise solution built with Java Spring Boot and microservices architecture.',
      longDescription:
        'A robust enterprise application featuring microservices architecture, API gateway, distributed caching, and comprehensive monitoring. Built for high availability and scalability.',
      image: { data: null },
      gallery: { data: [] },
      technologies: {
        data: [
          {
            id: 9,
            attributes: {
              name: 'Java',
              slug: 'java',
              color: '#ED8B00',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 10,
            attributes: {
              name: 'Spring Boot',
              slug: 'spring-boot',
              color: '#6DB33F',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 11,
            attributes: {
              name: 'PostgreSQL',
              slug: 'postgresql',
              color: '#336791',
              createdAt: '2024-01-01',
              updatedAt: '2024-01-01',
            },
          },
          {
            id: 12,
            attributes: {
              name: 'Docker',
              slug: 'docker',
              color: '#2496ED',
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
        'Handles 1M+ transactions/day',
        'Reduced system downtime by 95%',
        'Improved performance by 300%',
      ],
      slug: 'enterprise-java-application',
      featured: true,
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
      className="py-20 lg:py-32 bg-gradient-to-br from-white via-primary-50/30 to-accent-50/30 relative overflow-hidden"
      aria-labelledby="projects-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-20"></div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-accent-100 to-success-100 rounded-full mb-6">
            <span className="text-accent-700 font-semibold text-sm uppercase tracking-wider">Our Work</span>
          </div>
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-secondary-900 mb-6 leading-tight"
          >
            <span className="block mb-2">{showAll ? 'Complete' : 'Featured'}</span>
            <span className="bg-gradient-to-r from-accent-600 via-primary-600 to-success-600 bg-clip-text text-transparent">
              Project Portfolio
            </span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-secondary-600 max-w-4xl mx-auto leading-relaxed">
            {showAll
              ? 'Explore our comprehensive portfolio showcasing innovative solutions across diverse industries and cutting-edge technologies.'
              : 'Discover our most impactful projects that demonstrate our expertise in delivering exceptional digital solutions.'}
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

        {/* Enhanced Stats Section */}
        <div
          className="mt-20 bg-gradient-to-br from-secondary-900 via-primary-900 to-accent-900 rounded-3xl p-8 lg:p-16 shadow-2xl relative overflow-hidden"
          role="region"
          aria-label="Company statistics"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 pattern-grid opacity-10"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-12">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
                Proven Track Record
              </h3>
              <p className="text-lg text-white/80 max-w-2xl mx-auto">
                Numbers that speak to our commitment to excellence and client success
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { number: '100+', label: 'Projects Completed', icon: '🚀', color: 'from-primary-400 to-primary-600' },
                { number: '98%', label: 'Client Satisfaction', icon: '⭐', color: 'from-accent-400 to-accent-600' },
                { number: '24/7', label: 'Support Available', icon: '🛡️', color: 'from-success-400 to-success-600' },
                { number: '5+', label: 'Years Experience', icon: '🏆', color: 'from-orange-400 to-orange-600' },
              ].map((stat, index) => (
                <div key={index} className="group">
                  <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300`}>
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <div
                    className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-white to-primary-200 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300"
                    aria-label={stat.number}
                  >
                    {stat.number}
                  </div>
                  <div className="text-white/80 font-semibold text-lg">
                    {stat.label}
                  </div>
                </div>
              ))}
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
