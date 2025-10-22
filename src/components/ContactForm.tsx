'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ContactFormData } from '@/types/strapi';

// Zod validation schema
const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters long')
    .max(100, 'Name must be less than 100 characters')
    .regex(
      /^[a-zA-Z\s'-]+$/,
      'Name can only contain letters, spaces, hyphens, and apostrophes'
    ),
  email: z
    .string()
    .email('Please enter a valid email address')
    .max(255, 'Email must be less than 255 characters'),
  company: z
    .string()
    .max(100, 'Company name must be less than 100 characters')
    .optional()
    .or(z.literal('')),
  serviceInterest: z.string().optional().or(z.literal('')),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters long')
    .max(2000, 'Message must be less than 2000 characters'),
  consent: z
    .boolean()
    .refine(val => val === true, 'You must agree to be contacted'),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const serviceOptions = [
  'Web Development',
  'Mobile App Development',
  'Enterprise Solutions',
  'Technical Consulting',
  'UI/UX Design',
  'Other',
];

interface ContactFormProps {
  className?: string;
}

export default function ContactForm({ className = '' }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
    reset,
    watch,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onChange', // Enable real-time validation
    defaultValues: {
      name: '',
      email: '',
      company: '',
      serviceInterest: '',
      message: '',
      consent: false,
    },
  });

  // Watch form values for real-time feedback
  const watchedValues = watch();

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      // Prepare data for API (exclude consent field)
      const { consent, ...formData } = data;
      const submitData: ContactFormData = {
        ...formData,
        company: formData.company || undefined,
        serviceInterest: formData.serviceInterest || undefined,
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus({
          type: 'success',
          message:
            result.message ||
            "Thank you for your message! We'll get back to you within 24 hours.",
        });
        reset(); // Clear form on success
      } else {
        throw new Error(result.error || 'Failed to submit form');
      }
    } catch (error: any) {
      console.error('Form submission error:', error);
      setSubmitStatus({
        type: 'error',
        message:
          error.message ||
          'Something went wrong. Please try again or contact us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={className}>
      <h2
        id="contact-form-heading"
        className="text-2xl font-bold text-secondary-900 mb-6"
      >
        Send us a Message
      </h2>

      {/* Success/Error Messages */}
      {submitStatus.type && (
        <div
          className={`mb-6 p-4 rounded-lg ${
            submitStatus.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              {submitStatus.type === 'success' ? (
                <svg
                  className="w-5 h-5 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5 text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              )}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">{submitStatus.message}</p>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
        noValidate
        aria-labelledby="contact-form-heading"
        role="form"
      >
        {/* Name and Email Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {/* Name Field */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-secondary-700 mb-2"
            >
              Full Name *
            </label>
            <input
              {...register('name')}
              type="text"
              id="name"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors min-h-[44px] text-base ${
                errors.name
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                  : watchedValues.name && !errors.name
                    ? 'border-green-300 focus:ring-green-500 focus:border-green-500'
                    : 'border-secondary-300'
              }`}
              placeholder="Your full name"
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'name-error' : undefined}
              autoComplete="name"
            />
            {errors.name && (
              <p
                id="name-error"
                className="mt-1 text-sm text-red-600"
                role="alert"
              >
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-secondary-700 mb-2"
            >
              Email Address *
            </label>
            <input
              {...register('email')}
              type="email"
              id="email"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors min-h-[44px] text-base ${
                errors.email
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                  : watchedValues.email && !errors.email
                    ? 'border-green-300 focus:ring-green-500 focus:border-green-500'
                    : 'border-secondary-300'
              }`}
              placeholder="your.email@example.com"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              autoComplete="email"
            />
            {errors.email && (
              <p
                id="email-error"
                className="mt-1 text-sm text-red-600"
                role="alert"
              >
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        {/* Company Field */}
        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-secondary-700 mb-2"
          >
            Company Name
          </label>
          <input
            {...register('company')}
            type="text"
            id="company"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors min-h-[44px] text-base ${
              errors.company
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-secondary-300'
            }`}
            placeholder="Your company name (optional)"
            aria-invalid={errors.company ? 'true' : 'false'}
            aria-describedby={errors.company ? 'company-error' : undefined}
            autoComplete="organization"
          />
          {errors.company && (
            <p
              id="company-error"
              className="mt-1 text-sm text-red-600"
              role="alert"
            >
              {errors.company.message}
            </p>
          )}
        </div>

        {/* Service Interest Dropdown */}
        <div>
          <label
            htmlFor="serviceInterest"
            className="block text-sm font-medium text-secondary-700 mb-2"
          >
            Service Interest
          </label>
          <select
            {...register('serviceInterest')}
            id="serviceInterest"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors min-h-[44px] text-base ${
              errors.serviceInterest
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-secondary-300'
            }`}
            aria-invalid={errors.serviceInterest ? 'true' : 'false'}
            aria-describedby={
              errors.serviceInterest ? 'service-error' : undefined
            }
          >
            <option value="">Select a service (optional)</option>
            {serviceOptions.map(service => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errors.serviceInterest && (
            <p
              id="service-error"
              className="mt-1 text-sm text-red-600"
              role="alert"
            >
              {errors.serviceInterest.message}
            </p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-secondary-700 mb-2"
          >
            Message *
          </label>
          <textarea
            {...register('message')}
            id="message"
            rows={6}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-vertical text-base ${
              errors.message
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : watchedValues.message && !errors.message
                  ? 'border-green-300 focus:ring-green-500 focus:border-green-500'
                  : 'border-secondary-300'
            }`}
            placeholder="Tell us about your project, timeline, and any specific requirements..."
            aria-invalid={errors.message ? 'true' : 'false'}
            aria-describedby={
              errors.message ? 'message-error message-help' : 'message-help'
            }
          />
          <div className="mt-1 flex justify-between">
            <div>
              {errors.message && (
                <p
                  id="message-error"
                  className="text-sm text-red-600"
                  role="alert"
                >
                  {errors.message.message}
                </p>
              )}
            </div>
            <p id="message-help" className="text-sm text-secondary-500">
              {watchedValues.message?.length || 0}/2000 characters
            </p>
          </div>
        </div>

        {/* Consent Checkbox */}
        <div className="flex items-start">
          <input
            {...register('consent')}
            type="checkbox"
            id="consent"
            className={`mt-1 h-5 w-5 text-primary-600 focus:ring-primary-500 border-secondary-300 rounded touch-manipulation ${
              errors.consent ? 'border-red-300' : ''
            }`}
            aria-invalid={errors.consent ? 'true' : 'false'}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
          />
          <label
            htmlFor="consent"
            className="ml-3 text-sm sm:text-base text-secondary-600 cursor-pointer"
          >
            I agree to be contacted by Zelexsoft regarding my inquiry. We
            respect your privacy and will never share your information with
            third parties. *
          </label>
        </div>
        {errors.consent && (
          <p
            id="consent-error"
            className="text-sm text-red-600 ml-7"
            role="alert"
          >
            {errors.consent.message}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !isValid}
          className={`w-full py-4 px-6 text-lg font-medium rounded-lg transition-all duration-200 ${
            isSubmitting || !isValid
              ? 'bg-secondary-300 text-secondary-500 cursor-not-allowed'
              : 'btn-primary hover:shadow-lg transform hover:-translate-y-0.5'
          }`}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Sending Message...
            </div>
          ) : (
            'Send Message'
          )}
        </button>

        {/* Form Status Indicator */}
        {isDirty && (
          <div className="text-center">
            <p className="text-sm text-secondary-500">
              {isValid ? (
                <span className="text-green-600 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Form is ready to submit
                </span>
              ) : (
                'Please fix the errors above to submit the form'
              )}
            </p>
          </div>
        )}
      </form>

      {/* Quick Response Info */}
      <div className="mt-6 p-4 bg-primary-50 rounded-lg">
        <div className="flex items-start">
          <svg
            className="w-5 h-5 text-primary-600 mt-0.5 mr-3 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div className="text-sm text-primary-700">
            <p className="font-medium mb-1">Quick Response Guaranteed</p>
            <p>
              We typically respond to all inquiries within 24 hours during
              business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
