import { GetStaticProps, GetServerSideProps } from 'next';
import { useState, useEffect } from 'react';
import {
  getHomepageData,
  getServicesPageData,
  getPortfolioPageData,
  getAboutPageData,
  getService,
  getProject,
} from './strapi';

// Homepage data fetching
export const getHomepageProps: GetStaticProps = async () => {
  try {
    const data = await getHomepageData();
    
    return {
      props: data,
      revalidate: 300, // Revalidate every 5 minutes
    };
  } catch (error) {
    console.error('Error fetching homepage data:', error);
    
    return {
      props: {
        services: [],
        featuredProjects: [],
        companyInfo: null,
      },
      revalidate: 60, // Retry more frequently on error
    };
  }
};

// Services page data fetching
export const getServicesProps: GetStaticProps = async () => {
  try {
    const data = await getServicesPageData();
    
    return {
      props: data,
      revalidate: 600, // Revalidate every 10 minutes
    };
  } catch (error) {
    console.error('Error fetching services data:', error);
    
    return {
      props: {
        services: [],
      },
      revalidate: 60,
    };
  }
};

// Portfolio page data fetching
export const getPortfolioProps: GetStaticProps = async () => {
  try {
    const data = await getPortfolioPageData();
    
    return {
      props: data,
      revalidate: 600, // Revalidate every 10 minutes
    };
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    
    return {
      props: {
        projects: [],
        featuredProjects: [],
      },
      revalidate: 60,
    };
  }
};

// About page data fetching
export const getAboutProps: GetStaticProps = async () => {
  try {
    const data = await getAboutPageData();
    
    return {
      props: data,
      revalidate: 3600, // Revalidate every hour (team info changes less frequently)
    };
  } catch (error) {
    console.error('Error fetching about data:', error);
    
    return {
      props: {
        teamMembers: [],
        companyInfo: null,
      },
      revalidate: 60,
    };
  }
};

// Dynamic service page data fetching
export const getServiceProps: GetStaticProps<any, { slug: string }> = async ({ params }) => {
  if (!params?.slug) {
    return {
      notFound: true,
    };
  }

  try {
    const service = await getService(params.slug);
    
    if (!service) {
      return {
        notFound: true,
      };
    }
    
    return {
      props: {
        service,
      },
      revalidate: 600,
    };
  } catch (error) {
    console.error(`Error fetching service ${params.slug}:`, error);
    
    return {
      notFound: true,
    };
  }
};

// Dynamic project page data fetching
export const getProjectProps: GetStaticProps<any, { slug: string }> = async ({ params }) => {
  if (!params?.slug) {
    return {
      notFound: true,
    };
  }

  try {
    const project = await getProject(params.slug);
    
    if (!project) {
      return {
        notFound: true,
      };
    }
    
    return {
      props: {
        project,
      },
      revalidate: 600,
    };
  } catch (error) {
    console.error(`Error fetching project ${params.slug}:`, error);
    
    return {
      notFound: true,
    };
  }
};

// Server-side data fetching for contact form or real-time data
export const getContactServerSideProps: GetServerSideProps = async () => {
  try {
    const companyInfo = await getAboutPageData();
    
    return {
      props: {
        companyInfo: companyInfo.companyInfo,
      },
    };
  } catch (error) {
    console.error('Error fetching contact page data:', error);
    
    return {
      props: {
        companyInfo: null,
      },
    };
  }
};

// Utility for client-side data fetching
export async function fetchClientData<T>(
  endpoint: string,
  options?: RequestInit
): Promise<{ data: T | null; error: string | null }> {
  try {
    const response = await fetch(`/api/strapi/${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    return {
      data,
      error: null,
    };
  } catch (error: any) {
    return {
      data: null,
      error: error.message || 'Failed to fetch data',
    };
  }
}

// Hook-like utility for client-side data fetching with loading states
export function useClientData<T>(endpoint: string) {
  const [state, setState] = useState<{
    data: T | null;
    loading: boolean;
    error: string | null;
  }>({
    data: null,
    loading: true,
    error: null,
  });
  
  useEffect(() => {
    let mounted = true;
    
    fetchClientData<T>(endpoint)
      .then(({ data, error }) => {
        if (mounted) {
          setState({
            data,
            loading: false,
            error,
          });
        }
      });
    
    return () => {
      mounted = false;
    };
  }, [endpoint]);
  
  return state;
}

