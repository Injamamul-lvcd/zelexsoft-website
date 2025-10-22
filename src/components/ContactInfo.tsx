'use client';

import { useState, useEffect } from 'react';
import { CompanyInfo } from '@/types/strapi';

interface ContactInfoProps {
  companyInfo?: CompanyInfo | null;
  className?: string;
}

// Default contact information (fallback)
const defaultContactInfo = {
  email: 'hello@zelexsoft.com',
  phone: '+1 (555) 123-4567',
  businessHours: 'Monday - Friday, 9:00 AM - 6:00 PM EST',
  responseTime: 'Within 24 hours',
  address: 'Remote-first company serving clients worldwide',
  socialLinks: [
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/company/zelexsoft',
      icon: 'linkedin',
    },
    { platform: 'GitHub', url: 'https://github.com/zelexsoft', icon: 'github' },
    {
      platform: 'Twitter',
      url: 'https://twitter.com/zelexsoft',
      icon: 'twitter',
    },
  ],
};

export default function ContactInfo({
  companyInfo,
  className = '',
}: ContactInfoProps) {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isBusinessHours, setIsBusinessHours] = useState<boolean>(false);

  // Use company info from Strapi or fallback to default
  const contactData = companyInfo || defaultContactInfo;
  const email = companyInfo?.email || defaultContactInfo.email;
  const phone = companyInfo?.phone || defaultContactInfo.phone;
  const businessHours =
    companyInfo?.businessHours || defaultContactInfo.businessHours;
  const address = companyInfo?.address || defaultContactInfo.address;
  const socialLinks =
    companyInfo?.socialLinks || defaultContactInfo.socialLinks;

  // Update current time and business hours status
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        timeZone: 'America/New_York',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      });
      setCurrentTime(timeString);

      // Check if current time is within business hours (9 AM - 6 PM EST, Mon-Fri)
      const estTime = new Date(
        now.toLocaleString('en-US', { timeZone: 'America/New_York' })
      );
      const day = estTime.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      const hour = estTime.getHours();
      const isWeekday = day >= 1 && day <= 5; // Monday to Friday
      const isWorkingHours = hour >= 9 && hour < 18; // 9 AM to 6 PM
      setIsBusinessHours(isWeekday && isWorkingHours);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'linkedin':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        );
      case 'github':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        );
      case 'twitter':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
          </svg>
        );
      default:
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
            />
          </svg>
        );
    }
  };

  return (
    <div className={className}>
      <h2 className="text-2xl font-bold text-secondary-900 mb-6">
        Contact Information
      </h2>

      <div className="space-y-8">
        {/* Email */}
        <div className="flex items-start">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
            <svg
              className="w-6 h-6 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-1">
              Email
            </h3>
            <p className="text-secondary-600 mb-2">Send us an email anytime</p>
            <a
              href={`mailto:${email}`}
              className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              {email}
            </a>
          </div>
        </div>

        {/* Phone */}
        {phone && (
          <div className="flex items-start">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-1">
                Phone
              </h3>
              <p className="text-secondary-600 mb-2">
                Call us during business hours
              </p>
              <a
                href={`tel:${phone.replace(/\D/g, '')}`}
                className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                {phone}
              </a>
            </div>
          </div>
        )}

        {/* Business Hours */}
        <div className="flex items-start">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
            <svg
              className="w-6 h-6 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-1">
              Business Hours
            </h3>
            <p className="text-secondary-600 mb-2">When we&apos;re available</p>
            <p className="text-secondary-700 mb-2">{businessHours}</p>
            {currentTime && (
              <div className="flex items-center space-x-2">
                <div
                  className={`w-2 h-2 rounded-full ${isBusinessHours ? 'bg-green-500' : 'bg-red-500'}`}
                />
                <span className="text-sm text-secondary-600">
                  Current time: {currentTime} -{' '}
                  {isBusinessHours ? "We're available now" : 'Currently closed'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Response Time */}
        <div className="flex items-start">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
            <svg
              className="w-6 h-6 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-1">
              Response Time
            </h3>
            <p className="text-secondary-600 mb-2">How quickly we respond</p>
            <p className="text-secondary-700">Within 24 hours</p>
            <p className="text-sm text-secondary-500 mt-1">
              Typically faster during business hours
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
            <svg
              className="w-6 h-6 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-1">
              Location
            </h3>
            <p className="text-secondary-600 mb-2">Where we work</p>
            <p className="text-secondary-700">{address}</p>
          </div>
        </div>

        {/* Social Links */}
        {socialLinks && socialLinks.length > 0 && (
          <div className="flex items-start">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-1">
                Follow Us
              </h3>
              <p className="text-secondary-600 mb-3">
                Connect with us on social media
              </p>
              <div className="flex space-x-3">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-secondary-100 hover:bg-primary-100 rounded-lg flex items-center justify-center text-secondary-600 hover:text-primary-600 transition-colors"
                    aria-label={`Follow us on ${link.platform}`}
                  >
                    {getSocialIcon(link.platform)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FAQ Section */}
      <div className="mt-12 p-6 bg-secondary-50 rounded-lg">
        <h3 className="text-lg font-semibold text-secondary-900 mb-4">
          Frequently Asked Questions
        </h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-secondary-900 mb-1">
              How quickly can you start my project?
            </h4>
            <p className="text-sm text-secondary-600">
              We typically begin new projects within 1-2 weeks, depending on our
              current workload and project complexity.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-secondary-900 mb-1">
              Do you work with international clients?
            </h4>
            <p className="text-sm text-secondary-600">
              Yes! We work with clients worldwide and are experienced in
              managing projects across different time zones.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-secondary-900 mb-1">
              What information should I include in my message?
            </h4>
            <p className="text-sm text-secondary-600">
              Please describe your project goals, timeline, budget range, and
              any specific requirements or technologies you prefer.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-secondary-900 mb-1">
              Do you offer free consultations?
            </h4>
            <p className="text-sm text-secondary-600">
              Yes, we offer a free initial consultation to discuss your project
              requirements and provide preliminary recommendations.
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <div className="flex items-start">
          <svg
            className="w-5 h-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
          <div className="text-sm text-amber-800">
            <p className="font-medium mb-1">Urgent Support</p>
            <p>
              For existing clients with urgent technical issues, please mention
              "URGENT" in your email subject line. We monitor urgent requests
              24/7 and will respond within 2 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
