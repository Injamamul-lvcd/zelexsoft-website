// Strapi API Response Types
export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiEntity<T> {
  id: number;
  attributes: T & {
    createdAt: string;
    updatedAt: string;
    publishedAt?: string;
  };
}

export interface StrapiMedia {
  id: number;
  attributes: {
    name: string;
    alternativeText?: string;
    caption?: string;
    width: number;
    height: number;
    formats?: {
      thumbnail?: MediaFormat;
      small?: MediaFormat;
      medium?: MediaFormat;
      large?: MediaFormat;
    };
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl?: string;
    provider: string;
    provider_metadata?: any;
    createdAt: string;
    updatedAt: string;
  };
}

export interface MediaFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  path?: string;
  url: string;
}

// Content Types
export interface Service {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  technologies: { data: StrapiEntity<Technology>[] };
  features: string[];
  slug: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: { data: StrapiMedia | null };
  gallery: { data: StrapiMedia[] };
  technologies: { data: StrapiEntity<Technology>[] };
  category: { data: StrapiEntity<Category> };
  outcomes: string[];
  projectUrl?: string;
  slug: string;
  featured: boolean;
  createdAt?: string;
}

export interface Technology {
  name: string;
  slug: string;
  color?: string;
}

export interface Category {
  name: string;
  slug: string;
  description?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  position: string; // Standard field name
  role?: string; // Fallback compatibility
  bio: string;
  description?: string; // Fallback compatibility
  avatar?: { data: StrapiMedia }; // Standard field name
  image?: { data: StrapiMedia }; // Fallback compatibility
  skills: string[]; // Standard field name
  expertise?: string[]; // Fallback compatibility
  socialLinks: SocialLink[];
  order: number;
  isActive: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

export interface CompanyInfo {
  companyName: string;
  tagline: string;
  description: string;
  email: string;
  phone?: string;
  address?: string;
  businessHours: string;
  socialLinks: SocialLink[];
  logo: { data: StrapiMedia };
}

export interface ContactSubmission {
  name: string;
  email: string;
  company?: string;
  message: string;
  serviceInterest?: string;
  status: 'new' | 'contacted' | 'closed';
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
  serviceInterest?: string;
}
