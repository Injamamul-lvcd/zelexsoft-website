import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Layout } from '@/components/layout';
import WebVitals from '@/components/WebVitals';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Zelexsoft - Professional Software Development Services',
  description:
    'Expert software development services for modern businesses. Custom web applications, mobile apps, and enterprise solutions.',
  keywords:
    'software development, web development, mobile apps, custom software, enterprise solutions',
  authors: [{ name: 'Zelexsoft' }],
  creator: 'Zelexsoft',
  publisher: 'Zelexsoft',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://zelexsoft.com',
    siteName: 'Zelexsoft',
    title: 'Zelexsoft - Professional Software Development Services',
    description:
      'Expert software development services for modern businesses. Custom web applications, mobile apps, and enterprise solutions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zelexsoft - Professional Software Development Services',
    description:
      'Expert software development services for modern businesses. Custom web applications, mobile apps, and enterprise solutions.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <WebVitals />
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
