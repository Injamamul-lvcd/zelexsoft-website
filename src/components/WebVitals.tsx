'use client';

import { useEffect } from 'react';
import { reportWebVitals, initPerformanceMonitoring } from '@/lib/performance';

export default function WebVitals() {
  useEffect(() => {
    // Initialize performance monitoring
    initPerformanceMonitoring();

    // Import and setup web-vitals
    import('web-vitals')
      .then(({ onCLS, onFCP, onLCP, onTTFB, onINP }) => {
        onCLS(reportWebVitals);
        onFCP(reportWebVitals);
        onLCP(reportWebVitals);
        onTTFB(reportWebVitals);
        onINP(reportWebVitals);
      })
      .catch(error => {
        console.warn('Failed to load web-vitals:', error);
      });
  }, []);

  return null;
}
