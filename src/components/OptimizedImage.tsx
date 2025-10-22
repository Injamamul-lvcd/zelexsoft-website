'use client';

import Image, { ImageProps } from 'next/image';
import { useState, useEffect } from 'react';
import { getStrapiMediaUrl } from '@/lib/strapi-client';
import { generateBlurDataURL, placeholders } from '@/lib/placeholder';

interface OptimizedImageProps extends Omit<ImageProps, 'src'> {
  src: string;
  fallbackSrc?: string;
  lazy?: boolean;
  priority?: boolean;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
}

export default function OptimizedImage({
  src,
  fallbackSrc,
  alt,
  lazy = true,
  priority = false,
  quality = 85,
  placeholder = 'empty',
  blurDataURL,
  className = '',
  ...props
}: OptimizedImageProps) {
  const [imageSrc, setImageSrc] = useState(getStrapiMediaUrl(src));
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Generate default blur placeholder
  const getDefaultBlurDataURL = () => {
    return generateBlurDataURL(10, 10, '#f3f4f6');
  };

  useEffect(() => {
    setImageSrc(getStrapiMediaUrl(src));
    setImageError(false);
    setIsLoading(true);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && !imageError) {
      setImageSrc(getStrapiMediaUrl(fallbackSrc));
      setImageError(true);
    } else {
      // Set a default placeholder image
      setImageSrc(placeholders.project.default);
      setImageError(true);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  // Determine if image should be lazy loaded
  const shouldLazyLoad = lazy && !priority;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && placeholder === 'blur' && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}

      <Image
        src={imageSrc}
        alt={alt}
        quality={quality}
        priority={priority}
        loading={shouldLazyLoad ? 'lazy' : 'eager'}
        placeholder={placeholder}
        blurDataURL={
          blurDataURL ||
          (placeholder === 'blur' ? getDefaultBlurDataURL() : undefined)
        }
        onError={handleError}
        onLoad={handleLoad}
        className={`transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
        {...props}
      />
    </div>
  );
}

// Specialized components for common use cases
export function HeroImage(props: OptimizedImageProps) {
  return (
    <OptimizedImage
      {...props}
      priority={true}
      quality={90}
      placeholder="blur"
      lazy={false}
    />
  );
}

export function LazyImage(props: OptimizedImageProps) {
  return (
    <OptimizedImage
      {...props}
      lazy={true}
      priority={false}
      quality={80}
      placeholder="blur"
    />
  );
}

export function ThumbnailImage(props: OptimizedImageProps) {
  return (
    <OptimizedImage
      {...props}
      lazy={true}
      priority={false}
      quality={75}
      placeholder="blur"
    />
  );
}
