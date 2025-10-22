import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProject, getProjects } from '@/lib/strapi';
import { Project } from '@/types/strapi';
import Link from 'next/link';
import Image from 'next/image';
import { getStrapiMediaUrl } from '@/lib/strapi';
import StructuredData from '@/components/StructuredData';
import { generateProjectMetadata, generateBreadcrumbSchema } from '@/lib/seo';

interface ProjectDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all projects
export async function generateStaticParams() {
  try {
    const projects = await getProjects();
    return Array.isArray(projects)
      ? projects.map((project: any) => ({
          slug: project.slug,
        }))
      : [];
  } catch (error) {
    console.error('Error generating static params for projects:', error);
    return [];
  }
}

// Generate metadata for each project
export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params;
    const project = await getProject(resolvedParams.slug);

    if (!project) {
      return {
        title: 'Project Not Found - Zelexsoft',
      };
    }

    return generateProjectMetadata(project);
  } catch (error) {
    return {
      title: 'Project - Zelexsoft',
    };
  }
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  let project: Project | null = null;

  try {
    const resolvedParams = await params;
    project = await getProject(resolvedParams.slug);
  } catch (error) {
    const resolvedParams = await params;
    console.error(`Error fetching project ${resolvedParams.slug}:`, error);
  }

  if (!project) {
    notFound();
  }

  const images =
    project.gallery?.data || (project.image?.data ? [project.image.data] : []);

  // Generate structured data
  const structuredData = [
    generateBreadcrumbSchema([
      { name: 'Home', url: 'https://zelexsoft.com' },
      { name: 'Portfolio', url: 'https://zelexsoft.com/portfolio' },
      {
        name: project.title,
        url: `https://zelexsoft.com/portfolio/${project.slug}`,
      },
    ]),
  ];

  return (
    <div className="bg-white">
      <StructuredData data={structuredData} />
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container-custom py-4">
          <nav className="flex items-center space-x-2 text-sm text-secondary-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            <Link
              href="/portfolio"
              className="hover:text-primary-600 transition-colors"
            >
              Portfolio
            </Link>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span className="text-secondary-900 font-medium">
              {project.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom py-16 lg:py-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              {project.category?.data && (
                <span className="inline-block px-4 py-2 bg-primary-600 text-white rounded-full text-sm font-medium mb-4">
                  {project.category.data.attributes.name}
                </span>
              )}
              <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
                {project.title}
              </h1>
              <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
                {project.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              {project.projectUrl && (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-8 py-3 text-lg"
                >
                  View Live Project
                  <svg
                    className="w-5 h-5 ml-2 inline-block"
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
              <Link href="/contact" className="btn-outline px-8 py-3 text-lg">
                Start Similar Project
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Project Images */}
      {images.length > 0 && (
        <div className="container-custom py-16">
          <div className="max-w-6xl mx-auto">
            {images.length === 1 ? (
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={getStrapiMediaUrl(images[0].attributes.url)}
                  alt={
                    images[0].attributes.alternativeText ||
                    `${project.title} screenshot`
                  }
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {images.slice(0, 4).map((image, index) => (
                  <div
                    key={image.id}
                    className={`relative rounded-xl overflow-hidden shadow-lg ${
                      index === 0 ? 'lg:col-span-2 h-80' : 'h-64'
                    }`}
                  >
                    <Image
                      src={getStrapiMediaUrl(image.attributes.url)}
                      alt={
                        image.attributes.alternativeText ||
                        `${project.title} screenshot ${index + 1}`
                      }
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Project Details */}
      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-secondary-900 mb-6">
                Project Overview
              </h2>
              <div className="prose prose-lg max-w-none mb-8">
                <p className="text-secondary-600 leading-relaxed">
                  {project.longDescription || project.description}
                </p>
              </div>

              {/* Key Outcomes */}
              {project.outcomes && project.outcomes.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-secondary-900 mb-6">
                    Key Outcomes
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.outcomes.map((outcome, index) => (
                      <div
                        key={index}
                        className="flex items-start p-4 bg-green-50 rounded-lg"
                      >
                        <svg
                          className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-secondary-700 font-medium">
                          {outcome}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Technologies */}
              {project.technologies?.data &&
                project.technologies.data.length > 0 && (
                  <div className="bg-gray-50 rounded-xl p-6 mb-8">
                    <h3 className="text-xl font-bold text-secondary-900 mb-4">
                      Technologies Used
                    </h3>
                    <div className="space-y-3">
                      {project.technologies.data.map(tech => (
                        <div
                          key={tech.id}
                          className="flex items-center p-3 bg-white rounded-lg shadow-sm"
                        >
                          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                            <svg
                              className="w-4 h-4 text-primary-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                              />
                            </svg>
                          </div>
                          <span className="font-medium text-secondary-900">
                            {tech.attributes.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Project Info */}
              <div className="bg-primary-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-secondary-900 mb-4">
                  Project Details
                </h3>
                <div className="space-y-4">
                  {project.category?.data && (
                    <div>
                      <span className="text-sm font-medium text-secondary-600">
                        Category
                      </span>
                      <p className="text-secondary-900 font-semibold">
                        {project.category.data.attributes.name}
                      </p>
                    </div>
                  )}
                  {project.createdAt && (
                    <div>
                      <span className="text-sm font-medium text-secondary-600">
                        Completed
                      </span>
                      <p className="text-secondary-900 font-semibold">
                        {new Date(project.createdAt).getFullYear()}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-secondary-900">
        <div className="container-custom py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Interested in a Similar Project?
            </h2>
            <p className="text-xl text-secondary-300 mb-8">
              Let&apos;s discuss how we can create something amazing for your
              business too.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary px-8 py-3 text-lg">
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="btn-outline-white px-8 py-3 text-lg"
              >
                View More Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
