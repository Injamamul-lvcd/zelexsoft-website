'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

interface LazySectionProps {
  children: ReactNode;
  fallback?: ReactNode;
  rootMargin?: string;
  threshold?: number;
  className?: string;
  once?: boolean;
}

export default function LazySection({
  children,
  fallback = <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />,
  rootMargin = '50px',
  threshold = 0.1,
  className = '',
  once = true,
}: LazySectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            setHasBeenVisible(true);
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        rootMargin,
        threshold,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [rootMargin, threshold, once]);

  const shouldRender = isVisible || hasBeenVisible;

  return (
    <div ref={ref} className={className}>
      {shouldRender ? children : fallback}
    </div>
  );
}

// Specialized lazy components
export function LazyProjectCard({
  children,
  ...props
}: Omit<LazySectionProps, 'fallback'>) {
  return (
    <LazySection
      {...props}
      fallback={
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="h-48 bg-gray-200 animate-pulse" />
          <div className="p-6">
            <div className="h-6 bg-gray-200 animate-pulse rounded mb-3" />
            <div className="h-4 bg-gray-200 animate-pulse rounded mb-2" />
            <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
          </div>
        </div>
      }
    >
      {children}
    </LazySection>
  );
}

export function LazyServiceCard({
  children,
  ...props
}: Omit<LazySectionProps, 'fallback'>) {
  return (
    <LazySection
      {...props}
      fallback={
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gray-200 animate-pulse rounded-lg mr-4" />
            <div className="h-6 bg-gray-200 animate-pulse rounded flex-1" />
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 animate-pulse rounded" />
            <div className="h-4 bg-gray-200 animate-pulse rounded" />
            <div className="h-4 bg-gray-200 animate-pulse rounded w-2/3" />
          </div>
        </div>
      }
    >
      {children}
    </LazySection>
  );
}
