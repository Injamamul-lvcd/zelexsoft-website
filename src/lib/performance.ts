// Core Web Vitals monitoring and performance utilities

export interface WebVitalsMetric {
  id: string;
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  entries: PerformanceEntry[];
}

// Core Web Vitals thresholds
const THRESHOLDS = {
  CLS: { good: 0.1, poor: 0.25 },
  FID: { good: 100, poor: 300 },
  FCP: { good: 1800, poor: 3000 },
  LCP: { good: 2500, poor: 4000 },
  TTFB: { good: 800, poor: 1800 },
  INP: { good: 200, poor: 500 },
};

// Get rating based on metric value and thresholds
function getRating(
  name: string,
  value: number
): 'good' | 'needs-improvement' | 'poor' {
  const threshold = THRESHOLDS[name as keyof typeof THRESHOLDS];
  if (!threshold) return 'good';

  if (value <= threshold.good) return 'good';
  if (value <= threshold.poor) return 'needs-improvement';
  return 'poor';
}

// Send metrics to analytics (replace with your analytics service)
export function sendToAnalytics(metric: WebVitalsMetric) {
  // Example: Send to Google Analytics 4
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as any).gtag('event', metric.name, {
      event_category: 'Web Vitals',
      event_label: metric.id,
      value: Math.round(
        metric.name === 'CLS' ? metric.value * 1000 : metric.value
      ),
      custom_map: {
        metric_id: 'dimension1',
        metric_value: 'metric1',
        metric_delta: 'metric2',
        metric_rating: 'dimension2',
      },
    });
  }

  // Example: Send to custom analytics endpoint
  if (process.env.NODE_ENV === 'production') {
    fetch('/api/analytics/web-vitals', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: metric.name,
        value: metric.value,
        rating: metric.rating,
        delta: metric.delta,
        id: metric.id,
        url: window.location.href,
        timestamp: Date.now(),
      }),
    }).catch(console.error);
  }

  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log('Web Vitals:', {
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      delta: metric.delta,
    });
  }
}

// Report Web Vitals with enhanced rating
export function reportWebVitals(metric: any) {
  const enhancedMetric: WebVitalsMetric = {
    ...metric,
    rating: getRating(metric.name, metric.value),
  };

  sendToAnalytics(enhancedMetric);
}

// Performance observer for custom metrics
export function observePerformance() {
  if (typeof window === 'undefined') return;

  // Observe Long Tasks
  if ('PerformanceObserver' in window) {
    try {
      const longTaskObserver = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 50) {
            console.warn('Long Task detected:', {
              duration: entry.duration,
              startTime: entry.startTime,
              name: entry.name,
            });
          }
        }
      });
      longTaskObserver.observe({ entryTypes: ['longtask'] });
    } catch (e) {
      // Long task API not supported
    }

    // Observe Layout Shifts
    try {
      const clsObserver = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            console.log('Layout Shift:', {
              value: (entry as any).value,
              sources: (entry as any).sources,
            });
          }
        }
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      // Layout shift API not supported
    }
  }
}

// Resource loading performance
export function trackResourceLoading() {
  if (typeof window === 'undefined') return;

  window.addEventListener('load', () => {
    // Get navigation timing
    const navigation = performance.getEntriesByType(
      'navigation'
    )[0] as PerformanceNavigationTiming;

    if (navigation) {
      const metrics = {
        dns: navigation.domainLookupEnd - navigation.domainLookupStart,
        tcp: navigation.connectEnd - navigation.connectStart,
        ssl: navigation.connectEnd - navigation.secureConnectionStart,
        ttfb: navigation.responseStart - navigation.requestStart,
        download: navigation.responseEnd - navigation.responseStart,
        domParse:
          navigation.domContentLoadedEventStart - navigation.responseEnd,
        domReady:
          navigation.domContentLoadedEventEnd -
          navigation.domContentLoadedEventStart,
        loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
      };

      console.log('Navigation Timing:', metrics);
    }

    // Get resource timing
    const resources = performance.getEntriesByType(
      'resource'
    ) as PerformanceResourceTiming[];
    const slowResources = resources.filter(
      resource => resource.duration > 1000
    );

    if (slowResources.length > 0) {
      console.warn(
        'Slow Resources:',
        slowResources.map(r => ({
          name: r.name,
          duration: r.duration,
          size: r.transferSize,
        }))
      );
    }
  });
}

// Image loading optimization
export function optimizeImageLoading() {
  if (typeof window === 'undefined') return;

  // Preload critical images
  const preloadCriticalImages = () => {
    const criticalImages = document.querySelectorAll(
      'img[data-priority="high"]'
    );
    criticalImages.forEach(img => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = (img as HTMLImageElement).src;
      document.head.appendChild(link);
    });
  };

  // Lazy load non-critical images
  const lazyLoadImages = () => {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    preloadCriticalImages();
    lazyLoadImages();
  });
}

// Bundle size monitoring
export function monitorBundleSize() {
  if (typeof window === 'undefined' || process.env.NODE_ENV !== 'development')
    return;

  const scripts = Array.from(
    document.querySelectorAll('script[src]')
  ) as HTMLScriptElement[];
  const styles = Array.from(
    document.querySelectorAll('link[rel="stylesheet"]')
  ) as HTMLLinkElement[];

  Promise.all([
    ...scripts.map(async script => {
      try {
        const response = await fetch(script.src);
        return {
          type: 'script',
          url: script.src,
          size: response.headers.get('content-length') || 'unknown',
        };
      } catch {
        return null;
      }
    }),
    ...styles.map(async style => {
      try {
        const response = await fetch(style.href);
        return {
          type: 'stylesheet',
          url: style.href,
          size: response.headers.get('content-length') || 'unknown',
        };
      } catch {
        return null;
      }
    }),
  ]).then(results => {
    const validResults = results.filter(Boolean);
    console.log('Bundle Analysis:', validResults);
  });
}

// Performance budget checker
export function checkPerformanceBudget() {
  if (typeof window === 'undefined') return;

  window.addEventListener('load', () => {
    const navigation = performance.getEntriesByType(
      'navigation'
    )[0] as PerformanceNavigationTiming;
    const resources = performance.getEntriesByType(
      'resource'
    ) as PerformanceResourceTiming[];

    const budget = {
      totalSize: 2000000, // 2MB
      scriptSize: 500000, // 500KB
      styleSize: 100000, // 100KB
      imageSize: 1000000, // 1MB
      loadTime: 3000, // 3 seconds
    };

    const actual = {
      totalSize: resources.reduce((sum, r) => sum + (r.transferSize || 0), 0),
      scriptSize: resources
        .filter(r => r.name.includes('.js'))
        .reduce((sum, r) => sum + (r.transferSize || 0), 0),
      styleSize: resources
        .filter(r => r.name.includes('.css'))
        .reduce((sum, r) => sum + (r.transferSize || 0), 0),
      imageSize: resources
        .filter(r => r.name.match(/\.(jpg|jpeg|png|gif|webp|avif|svg)$/i))
        .reduce((sum, r) => sum + (r.transferSize || 0), 0),
      loadTime: navigation.loadEventEnd - navigation.fetchStart,
    };

    const budgetStatus = Object.entries(budget).map(([key, budgetValue]) => ({
      metric: key,
      budget: budgetValue,
      actual: actual[key as keyof typeof actual],
      status:
        actual[key as keyof typeof actual] <= budgetValue ? 'pass' : 'fail',
      percentage: Math.round(
        (actual[key as keyof typeof actual] / budgetValue) * 100
      ),
    }));

    console.log('Performance Budget:', budgetStatus);

    // Alert if budget exceeded
    const failedMetrics = budgetStatus.filter(m => m.status === 'fail');
    if (failedMetrics.length > 0) {
      console.warn('Performance budget exceeded:', failedMetrics);
    }
  });
}

// Initialize all performance monitoring
export function initPerformanceMonitoring() {
  if (typeof window === 'undefined') return;

  observePerformance();
  trackResourceLoading();
  optimizeImageLoading();
  monitorBundleSize();
  checkPerformanceBudget();
}
