'use client';

import { useState, useMemo } from 'react';
import { Project } from '@/types/strapi';
import ProjectCard from '@/components/ProjectCard';
import ProjectModal from '@/components/ProjectModal';
import Link from 'next/link';

interface PortfolioClientProps {
  projects: Project[];
  featuredProjects: Project[];
}

export default function PortfolioClient({
  projects,
  featuredProjects,
}: PortfolioClientProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Extract unique categories from projects
  const categories = useMemo(() => {
    const categorySet = new Set(['All']);
    projects.forEach(project => {
      if (project.category?.data?.attributes?.name) {
        categorySet.add(project.category.data.attributes.name);
      }
    });
    return Array.from(categorySet);
  }, [projects]);

  // Filter projects based on selected category
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return projects;
    }
    return projects.filter(
      project => project.category?.data?.attributes?.name === selectedCategory
    );
  }, [projects, selectedCategory]);

  const handleViewDetails = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Discover the innovative solutions we&apos;ve built for our
              clients. Each project represents our commitment to excellence and
              technical expertise.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <div className="container-custom py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-secondary-600">
              Highlighting some of our most successful and innovative solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {featuredProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={true}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Projects */}
      <div className="bg-secondary-50">
        <div className="container-custom py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              All Projects
            </h2>
            <p className="text-lg text-secondary-600">
              Browse our complete portfolio of successful projects
            </p>
          </div>

          {/* Category Filter */}
          {categories.length > 1 && (
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                    category === selectedCategory
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-secondary-600 hover:bg-primary-50 hover:text-primary-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          {/* No Projects Message */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-12 h-12 text-secondary-400"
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
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                No projects found
              </h3>
              <p className="text-secondary-600 mb-6">
                No projects match the selected category. Try selecting a
                different category.
              </p>
              <button
                onClick={() => setSelectedCategory('All')}
                className="btn-primary"
              >
                View All Projects
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-secondary-900">
        <div className="container-custom py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-secondary-300 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss how we can help you achieve similar results for
              your business.
            </p>
            <Link href="/contact" className="btn-primary px-8 py-3 text-lg">
              Get Started Today
            </Link>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
