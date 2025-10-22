'use client';

import { useState, useEffect, useCallback } from 'react';

interface UseStrapiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseStrapiOptions {
  immediate?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: string) => void;
}

// Custom hook for fetching data from Strapi API
export function useStrapi<T>(
  endpoint: string,
  params?: Record<string, any>,
  options: UseStrapiOptions = {}
) {
  const { immediate = true, onSuccess, onError } = options;

  const [state, setState] = useState<UseStrapiState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const fetchData = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const queryString = params
        ? new URLSearchParams(
            Object.entries(params).reduce(
              (acc, [key, value]) => {
                if (typeof value === 'object') {
                  acc[key] = JSON.stringify(value);
                } else {
                  acc[key] = String(value);
                }
                return acc;
              },
              {} as Record<string, string>
            )
          ).toString()
        : '';

      const url = `/api/strapi/${endpoint}${queryString ? `?${queryString}` : ''}`;

      const response = await fetch(url);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP ${response.status}`);
      }

      const data = await response.json();

      setState({
        data,
        loading: false,
        error: null,
      });

      onSuccess?.(data);
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to fetch data';
      setState({
        data: null,
        loading: false,
        error: errorMessage,
      });

      onError?.(errorMessage);
    }
  }, [endpoint, params, onSuccess, onError]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, [fetchData, immediate]);

  return {
    ...state,
    refetch,
  };
}

// Hook for submitting contact form
export function useContactForm() {
  const [state, setState] = useState<{
    loading: boolean;
    success: boolean;
    error: string | null;
  }>({
    loading: false,
    success: false,
    error: null,
  });

  const submitForm = useCallback(async (formData: any) => {
    setState({ loading: true, success: false, error: null });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || `HTTP ${response.status}`);
      }

      setState({
        loading: false,
        success: true,
        error: null,
      });

      return { success: true, message: result.message };
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to submit form';
      setState({
        loading: false,
        success: false,
        error: errorMessage,
      });

      return { success: false, error: errorMessage };
    }
  }, []);

  const reset = useCallback(() => {
    setState({ loading: false, success: false, error: null });
  }, []);

  return {
    ...state,
    submitForm,
    reset,
  };
}

// Hook for fetching services
export function useServices() {
  return useStrapi<any[]>('services', {
    populate: ['technologies', 'icon'],
    sort: ['createdAt:desc'],
  });
}

// Hook for fetching projects
export function useProjects(featured?: boolean) {
  const params = {
    populate: ['image', 'gallery', 'technologies', 'category'],
    sort: ['createdAt:desc'],
    ...(featured && { filters: { featured: { $eq: true } } }),
  };

  return useStrapi<any[]>('projects', params);
}

// Hook for fetching team members
export function useTeamMembers() {
  return useStrapi<any[]>('team-members', {
    populate: ['image'],
    sort: ['order:asc'],
  });
}

// Hook for fetching company info
export function useCompanyInfo() {
  return useStrapi<any>('company-info', {
    populate: ['logo'],
  });
}

// Hook for fetching single service by slug
export function useService(slug: string) {
  return useStrapi<any[]>(
    `services`,
    {
      filters: { slug: { $eq: slug } },
      populate: ['technologies', 'icon'],
    },
    {
      immediate: !!slug,
    }
  );
}

// Hook for fetching single project by slug
export function useProject(slug: string) {
  return useStrapi<any[]>(
    `projects`,
    {
      filters: { slug: { $eq: slug } },
      populate: ['image', 'gallery', 'technologies', 'category'],
    },
    {
      immediate: !!slug,
    }
  );
}
