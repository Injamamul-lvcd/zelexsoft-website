'use client';

import { Project } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi-client';
import Link from 'next/link';
import { LazyImage } from '@/components/OptimizedImage';
import { useState } from 'react';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  onViewDetails?: (project: Project) => void;
}

export default function ProjectCard({
  project,
  featured = false,
  onViewDetails,
}: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const getImageUrl = () => {
    if (project.image?.data?.attributes?.url) {
      return getStrapiMediaUrl(project.image.data.attributes.url);
    }
    return null;
  };

  const getImageAlt = () => {
    return (
      project.image?.data?.attributes?.alternativeText ||
      `${project.title} project screenshot`
    );
  };

  const cardClasses = featured
    ? 'group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-primary-200 overflow-hidden'
    : 'group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden';

  return (
    <div className={cardClasses}>
      {/* Project Image */}
      <div className="relative h-48 lg:h-56 overflow-hidden bg-gradient-to-br from-primary-50 to-secondary-50">
        {getImageUrl() && !imageError ? (
          <LazyImage
            src={getImageUrl()!}
            alt={getImageAlt()}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            priority={featured}
            quality={featured ? 85 : 75}
            fallbackSrc="/images/project-placeholder.jpg"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100">
            <svg
              className="w-16 h-16 text-primary-400"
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
        )}

        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-4 left-4">
            <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              Featured
            </span>
          </div>
        )}

        {/* Category Badge */}
        {project.category?.data && (
          <div className="absolute top-4 right-4">
            <span className="bg-white/90 backdrop-blur-sm text-secondary-700 px-3 py-1 rounded-full text-sm font-medium">
              {project.category.data.attributes.name}
            </span>
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="p-6">
        {/* Project Title */}
        <h3 className="text-xl font-semibold text-secondary-900 mb-3 group-hover:text-primary-600 transition-colors duration-200">
          {project.title}
        </h3>

        {/* Project Description */}
        <p className="text-secondary-600 mb-4 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Technology Tags */}
        {project.technologies?.data && project.technologies.data.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {project.technologies.data.slice(0, 4).map(tech => (
                <span
                  key={tech.id}
                  className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-md font-medium"
                  style={{
                    backgroundColor: tech.attributes.color
                      ? `${tech.attributes.color}20`
                      : undefined,
                    color: tech.attributes.color || undefined,
                  }}
                >
                  {tech.attributes.name}
                </span>
              ))}
              {project.technologies.data.length > 4 && (
                <span className="px-2 py-1 bg-secondary-100 text-secondary-600 text-xs rounded-md font-medium">
                  +{project.technologies.data.length - 4}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Project Outcomes */}
        {project.outcomes && project.outcomes.length > 0 && (
          <div className="mb-4">
            <div className="space-y-1">
              {project.outcomes.slice(0, 2).map((outcome, index) => (
                <div
                  key={index}
                  className="flex items-center text-sm text-secondary-600"
                >
                  <svg
                    className="w-4 h-4 text-green-500 mr-2 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {outcome}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => onViewDetails?.(project)}
            className="flex-1 btn-primary py-2 px-4 text-sm font-medium hover:bg-primary-700 transition-colors duration-200"
          >
            View Details
            <svg
              className="w-4 h-4 ml-1 inline-block"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
          </button>

          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline py-2 px-4 text-sm font-medium hover:bg-primary-600 hover:text-white transition-all duration-200"
            >
              <svg
                className="w-4 h-4 inline-block"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
