import 'server-only';

import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { StrapiResponse, StrapiEntity } from '@/types/strapi';

// Retry configuration
const RETRY_ATTEMPTS = 3;
const RETRY_DELAY = 1000; // 1 second

// Create Strapi API client with enhanced configuration
const strapiApi = axios.create({
  baseURL: process.env.STRAPI_API_URL || 'http://localhost:1337',
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
    ...(process.env.STRAPI_API_TOKEN &&
      process.env.STRAPI_API_TOKEN !== 'your-strapi-api-token-here' && {
      Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
    }),
  },
});

// Enhanced error handling interface
interface StrapiError {
  message: string;
  status?: number;
  details?: any;
}

// Retry utility function
async function retryRequest<T>(
  requestFn: () => Promise<T>,
  attempts: number = RETRY_ATTEMPTS
): Promise<T> {
  try {
    return await requestFn();
  } catch (error) {
    if (attempts > 1 && shouldRetry(error as AxiosError)) {
      await delay(RETRY_DELAY);
      return retryRequest(requestFn, attempts - 1);
    }
    throw error;
  }
}

// Determine if request should be retried
function shouldRetry(error: AxiosError): boolean {
  if (!error.response) return true; // Network error
  const status = error.response.status;
  return status >= 500 || status === 429; // Server errors or rate limiting
}

// Delay utility
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Enhanced error handling
function handleStrapiError(error: any, endpoint: string): StrapiError {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    return {
      message: data?.error?.message || `HTTP ${status} error`,
      status,
      details: data?.error?.details || data,
    };
  } else if (error.request) {
    // Network error
    return {
      message: 'Network error - unable to reach Strapi server',
      details: error.message,
    };
  } else {
    // Other error
    return {
      message: error.message || 'Unknown error occurred',
      details: error,
    };
  }
}

// Generic function to fetch data from Strapi with retry logic and error handling
export async function fetchFromStrapi<T>(
  endpoint: string,
  params?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<StrapiResponse<T>> {
  // If Strapi is disabled, throw an error to trigger fallback
  if (process.env.DISABLE_STRAPI === 'true') {
    throw new Error('Strapi is disabled - using fallback data');
  }

  try {
    const response = await retryRequest(() =>
      strapiApi.get(`/api/${endpoint}`, { params, ...config })
    );
    return response.data;
  } catch (error) {
    const strapiError = handleStrapiError(error, endpoint);

    // Only log in development, don't spam production logs
    if (process.env.NODE_ENV === 'development') {
      console.warn(
        `Strapi API unavailable (${endpoint}):`,
        strapiError.message
      );
    }

    // Create a more descriptive error for fallback handling
    const enhancedError = new Error(`Strapi API Error: ${strapiError.message}`);
    (enhancedError as any).status = strapiError.status;
    (enhancedError as any).details = strapiError.details;
    (enhancedError as any).isStrapiError = true;
    throw enhancedError;
  }
}

// Enhanced API functions with proper typing and error handling
export async function getServices() {
  try {
    return await getStaticData<any[]>('services', {
      populate: ['technologies'],
      sort: ['createdAt:desc'],
    });
  } catch (error) {
    // Return empty array as fallback
    return [];
  }
}

export async function getService(slug: string) {
  const response = await getStaticData<any[]>('services', {
    filters: { slug: { $eq: slug } },
    populate: ['technologies', 'icon'],
  });
  return Array.isArray(response) ? response[0] : null;
}

export async function getProjects() {
  return getStaticData<any[]>('projects', {
    populate: ['image', 'gallery', 'technologies', 'category'],
    sort: ['createdAt:desc'],
  });
}

export async function getFeaturedProjects() {
  try {
    return await getStaticData<any[]>('projects', {
      filters: { featured: { $eq: true } },
      populate: ['image', 'gallery', 'technologies', 'category'],
      sort: ['createdAt:desc'],
    });
  } catch (error) {
    // Return empty array as fallback
    return [];
  }
}

export async function getProject(slug: string) {
  const response = await getStaticData<any[]>('projects', {
    filters: { slug: { $eq: slug } },
    populate: ['image', 'gallery', 'technologies', 'category'],
  });
  return Array.isArray(response) ? response[0] : null;
}

export async function getTeamMembers() {
  return getStaticData<any[]>('team-members', {
    populate: ['avatar', 'image', 'skills'],
    sort: ['order:asc', 'createdAt:desc'],
  });
}

export async function getCompanyInfo() {
  try {
    // Company-info is a single type, not a collection
    const response = await fetchFromStrapi<StrapiEntity<any>>('company-info', {
      populate: ['logo'],
    });

    // For single types, the response structure is different
    if (response.data) {
      return {
        id: response.data.id,
        ...response.data.attributes,
      };
    }

    // Return fallback company info
    return {
      id: 1,
      companyName: 'Zelexsoft',
      tagline: 'Innovative Software Solutions',
      description:
        'We create cutting-edge software solutions that drive business growth and innovation.',
      email: 'contact@zelexsoft.com',
      phone: '+1 (555) 123-4567',
      address: '123 Tech Street, Innovation City, IC 12345',
      businessHours: 'Monday - Friday: 9:00 AM - 6:00 PM',
      socialLinks: [
        { platform: 'LinkedIn', url: 'https://linkedin.com/company/zelexsoft' },
        { platform: 'Twitter', url: 'https://twitter.com/zelexsoft' },
        { platform: 'GitHub', url: 'https://github.com/zelexsoft' },
      ],
      logo: null,
    };
  } catch (error) {
    // Return fallback data on error
    return {
      id: 1,
      companyName: 'Zelexsoft',
      tagline: 'Innovative Software Solutions',
      description:
        'We create cutting-edge software solutions that drive business growth and innovation.',
      email: 'contact@zelexsoft.com',
      phone: '+1 (555) 123-4567',
      address: '123 Tech Street, Innovation City, IC 12345',
      businessHours: 'Monday - Friday: 9:00 AM - 6:00 PM',
      socialLinks: [
        { platform: 'LinkedIn', url: 'https://linkedin.com/company/zelexsoft' },
        { platform: 'Twitter', url: 'https://twitter.com/zelexsoft' },
        { platform: 'GitHub', url: 'https://github.com/zelexsoft' },
      ],
      logo: null,
    };
  }
}

// Enhanced contact form submission with retry logic
export async function submitContactForm(data: any) {
  try {
    const response = await retryRequest(() =>
      strapiApi.post('/api/contact-submissions', { data })
    );
    return {
      success: true,
      data: response.data,
      message: 'Contact form submitted successfully',
    };
  } catch (error) {
    const strapiError = handleStrapiError(error, 'contact-submissions');
    console.error('Error submitting contact form:', strapiError);

    return {
      success: false,
      error: strapiError.message,
      details: strapiError.details,
    };
  }
}

// Batch data fetching for homepage
export async function getHomepageData() {
  return safeStrapi(
    async () => {
      const [services, featuredProjects, companyInfo] =
        await Promise.allSettled([
          getServices(),
          getFeaturedProjects(),
          getCompanyInfo(),
        ]);

      return {
        services: services.status === 'fulfilled' ? services.value : [],
        featuredProjects:
          featuredProjects.status === 'fulfilled' ? featuredProjects.value : [],
        companyInfo:
          companyInfo.status === 'fulfilled' ? companyInfo.value : null,
      };
    },
    {
      services: [],
      featuredProjects: [],
      companyInfo: null,
    }
  );
}

// Batch data fetching for services page
export async function getServicesPageData() {
  return safeStrapi(
    async () => {
      const services = await getServices();
      return { services };
    },
    { services: [] }
  );
}

// Batch data fetching for portfolio page
export async function getPortfolioPageData() {
  return safeStrapi(
    async () => {
      const [projects, featuredProjects] = await Promise.allSettled([
        getProjects(),
        getFeaturedProjects(),
      ]);

      return {
        projects: projects.status === 'fulfilled' ? projects.value : [],
        featuredProjects:
          featuredProjects.status === 'fulfilled' ? featuredProjects.value : [],
      };
    },
    {
      projects: [],
      featuredProjects: [],
    }
  );
}

// Batch data fetching for about page
export async function getAboutPageData() {
  return safeStrapi(
    async () => {
      const [teamMembers, companyInfo] = await Promise.allSettled([
        getTeamMembers(),
        getCompanyInfo(),
      ]);

      return {
        teamMembers:
          teamMembers.status === 'fulfilled' ? teamMembers.value : [],
        companyInfo:
          companyInfo.status === 'fulfilled' ? companyInfo.value : null,
      };
    },
    {
      teamMembers: [],
      companyInfo: null,
    }
  );
}

// Helper function to get media URL
export function getStrapiMediaUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return `${process.env.STRAPI_API_URL || 'http://localhost:1337'}${url}`;
}

// Helper function to format Strapi data
export function formatStrapiData<T>(
  data: StrapiEntity<T> | StrapiEntity<T>[]
): T | T[] {
  if (Array.isArray(data)) {
    return data.map(item => item.attributes);
  }
  return data.attributes;
}

// Content transformation utilities
export function transformStrapiContent<T>(
  data: StrapiResponse<StrapiEntity<T>[]> | StrapiResponse<StrapiEntity<T>>
): T | T[] {
  if (Array.isArray(data.data)) {
    return data.data.map(item => ({
      id: item.id,
      ...item.attributes,
    }));
  }
  return {
    id: data.data.id,
    ...data.data.attributes,
  };
}

// Transform media objects to include full URLs
export function transformMediaUrls(obj: any): any {
  if (!obj) return obj;

  if (typeof obj === 'string') return obj;

  if (Array.isArray(obj)) {
    return obj.map(transformMediaUrls);
  }

  if (typeof obj === 'object') {
    const transformed: any = {};

    for (const [key, value] of Object.entries(obj)) {
      if (key === 'url' && typeof value === 'string') {
        transformed[key] = getStrapiMediaUrl(value);
      } else if (key === 'formats' && value && typeof value === 'object') {
        // Transform image format URLs
        transformed[key] = Object.entries(value).reduce(
          (acc, [formatKey, formatValue]: [string, any]) => {
            acc[formatKey] = {
              ...formatValue,
              url: getStrapiMediaUrl(formatValue.url),
            };
            return acc;
          },
          {} as any
        );
      } else {
        transformed[key] = transformMediaUrls(value);
      }
    }

    return transformed;
  }

  return obj;
}

// Next.js optimized data fetching functions
export async function getStaticData<T>(
  endpoint: string,
  params?: Record<string, any>
): Promise<T> {
  try {
    const response = await fetchFromStrapi<StrapiEntity<T>[]>(endpoint, params);
    const transformed = transformStrapiContent(response);
    return transformMediaUrls(transformed) as T;
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`Strapi API unavailable for ${endpoint}, using fallback data`);
    }
    // Return empty data structure for static generation
    return [] as T;
  }
}

export async function getServerSideData<T>(
  endpoint: string,
  params?: Record<string, any>
): Promise<{ data: T | null; error: string | null }> {
  try {
    const response = await fetchFromStrapi<StrapiEntity<T>[]>(endpoint, params);
    const transformed = transformStrapiContent(response);
    return {
      data: transformMediaUrls(transformed) as T,
      error: null,
    };
  } catch (error: any) {
    return {
      data: null,
      error: error.message || 'Failed to fetch data',
    };
  }
}

// Cache management for static generation
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export async function getCachedData<T>(
  endpoint: string,
  params?: Record<string, any>
): Promise<T> {
  const cacheKey = `${endpoint}-${JSON.stringify(params || {})}`;
  const cached = cache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const data = await getStaticData<T>(endpoint, params);
  cache.set(cacheKey, { data, timestamp: Date.now() });

  return data;
}

// Validation utilities
export function validateStrapiResponse<T>(
  data: any,
  requiredFields: string[] = []
): data is StrapiResponse<T> {
  if (!data || typeof data !== 'object') return false;
  if (!data.data) return false;

  // Check required fields if specified
  if (requiredFields.length > 0) {
    const checkFields = (obj: any): boolean => {
      return requiredFields.every(field => {
        const keys = field.split('.');
        let current = obj;
        for (const key of keys) {
          if (!current || typeof current !== 'object' || !(key in current)) {
            return false;
          }
          current = current[key];
        }
        return true;
      });
    };

    if (Array.isArray(data.data)) {
      return data.data.every(
        (item: any) => item.attributes && checkFields(item.attributes)
      );
    } else {
      return data.data.attributes && checkFields(data.data.attributes);
    }
  }

  return true;
}

// Functions for sitemap generation
export async function getAllServices() {
  try {
    const response = await fetchFromStrapi<StrapiEntity<any>[]>('services', {
      populate: ['technologies'],
      sort: ['createdAt:desc'],
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching all services for sitemap:', error);
    return [];
  }
}

export async function getAllProjects() {
  try {
    const response = await fetchFromStrapi<StrapiEntity<any>[]>('projects', {
      populate: ['technologies', 'category'],
      sort: ['createdAt:desc'],
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching all projects for sitemap:', error);
    return [];
  }
}

// Error boundary for Strapi operations
export async function safeStrapi<T>(
  operation: () => Promise<T>,
  fallback: T
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    console.error('Strapi operation failed, using fallback:', error);
    return fallback;
  }
}
