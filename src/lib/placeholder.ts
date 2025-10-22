// Utility functions for generating placeholder images and data

export function generatePlaceholderSVG(
  width: number = 400,
  height: number = 300,
  text: string = 'Image',
  backgroundColor: string = '#f3f4f6',
  textColor: string = '#9ca3af'
): string {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${backgroundColor}"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="16" fill="${textColor}" text-anchor="middle" dominant-baseline="middle">
        ${text}
      </text>
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export function generateBlurDataURL(
  width: number = 10,
  height: number = 10,
  color: string = '#f3f4f6'
): string {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${color}"/>
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export function generateGradientPlaceholder(
  width: number = 400,
  height: number = 300,
  colors: [string, string] = ['#3b82f6', '#8b5cf6']
): string {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${colors[0]};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${colors[1]};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad)"/>
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

// Common placeholder configurations
export const placeholders = {
  project: {
    default: generatePlaceholderSVG(400, 300, 'Project Image'),
    hero: generatePlaceholderSVG(800, 400, 'Project Hero'),
    thumbnail: generatePlaceholderSVG(200, 150, 'Thumbnail'),
  },
  service: {
    default: generatePlaceholderSVG(300, 200, 'Service Image'),
    icon: generatePlaceholderSVG(64, 64, 'Icon'),
  },
  team: {
    default: generatePlaceholderSVG(200, 200, 'Team Member'),
    avatar: generatePlaceholderSVG(100, 100, 'Avatar'),
  },
  company: {
    logo: generatePlaceholderSVG(200, 80, 'Logo'),
    hero: generateGradientPlaceholder(1200, 600),
  },
};

// Blur data URLs for different use cases
export const blurDataURLs = {
  light: generateBlurDataURL(10, 10, '#f9fafb'),
  dark: generateBlurDataURL(10, 10, '#1f2937'),
  primary: generateBlurDataURL(10, 10, '#3b82f6'),
  secondary: generateBlurDataURL(10, 10, '#8b5cf6'),
};