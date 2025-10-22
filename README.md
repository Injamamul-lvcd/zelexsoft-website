# Zelexsoft Website

A modern, professional company website built with Next.js 14, TypeScript, and Tailwind CSS. This website showcases Zelexsoft's software development services and integrates with a Strapi CMS backend for content management.

## Features

- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS** with custom design system
- **Strapi CMS** integration for content management
- **Responsive design** optimized for all devices
- **SEO optimized** with meta tags and structured data
- **Contact forms** with validation
- **Performance optimized** with image optimization and code splitting

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Strapi CMS backend running (see zelexsoft-cms repository)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd zelexsoft-website
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Strapi API configuration:

```
STRAPI_API_URL=http://localhost:1337
STRAPI_API_TOKEN=your-strapi-api-token-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Homepage
├── components/         # Reusable React components
├── lib/               # Utility functions and API clients
│   ├── strapi.ts      # Strapi API integration
│   └── utils.ts       # General utilities
└── types/             # TypeScript type definitions
    └── strapi.ts      # Strapi-related types
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Environment Variables

| Variable               | Description                         | Default                 |
| ---------------------- | ----------------------------------- | ----------------------- |
| `STRAPI_API_URL`       | Strapi backend URL                  | `http://localhost:1337` |
| `STRAPI_API_TOKEN`     | Strapi API token for authentication | -                       |
| `NEXT_PUBLIC_SITE_URL` | Public site URL                     | `http://localhost:3000` |

## Deployment

### Frontend (Vercel)

1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Strapi)

Ensure your Strapi CMS is deployed and accessible at the URL specified in `STRAPI_API_URL`.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is proprietary software owned by Zelexsoft.
