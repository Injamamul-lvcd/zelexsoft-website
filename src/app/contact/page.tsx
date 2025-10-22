import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import ContactInfo from '@/components/ContactInfo';
import { getCompanyInfo } from '@/lib/strapi';
import { CompanyInfo } from '@/types/strapi';

export const metadata: Metadata = {
  title: 'Contact Us - Zelexsoft',
  description:
    'Get in touch with Zelexsoft for your software development needs. We respond within 24 hours.',
  openGraph: {
    title: 'Contact Us - Zelexsoft',
    description:
      'Get in touch with Zelexsoft for your software development needs. We respond within 24 hours.',
  },
};

export default async function ContactPage() {
  // Fetch company info from Strapi (with fallback)
  let companyInfo: CompanyInfo | null = null;
  try {
    companyInfo = await getCompanyInfo();
  } catch (error) {
    console.error('Failed to fetch company info:', error);
    // Will use default values in ContactInfo component
  }
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="container-custom py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Ready to start your next software project? We&apos;d love to hear
              from you. Let&apos;s discuss how we can help bring your ideas to
              life.
            </p>
          </div>
        </div>
      </div>

      <div className="container-custom py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <ContactForm />

          {/* Contact Information */}
          <ContactInfo companyInfo={companyInfo} />
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-secondary-900">
        <div className="container-custom py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Prefer to Schedule a Call?
            </h2>
            <p className="text-xl text-secondary-300 mb-8 max-w-2xl mx-auto">
              Sometimes it&apos;s easier to discuss your project over a call.
              We&apos;re happy to schedule a consultation at your convenience.
            </p>
            <button className="btn-primary px-8 py-3 text-lg">
              Schedule a Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
