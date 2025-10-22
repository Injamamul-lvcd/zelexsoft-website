import { NextRequest, NextResponse } from 'next/server';
import { submitContactForm } from '@/lib/strapi';
import { ContactFormData } from '@/types/strapi';

// Email notification function (placeholder - implement with your preferred email service)
async function sendEmailNotification(
  contactData: ContactFormData & { submittedAt: string }
) {
  // This is a placeholder for email notification
  // In production, you would integrate with services like:
  // - SendGrid, Mailgun, AWS SES, Resend, etc.

  console.log('📧 New contact form submission:', {
    name: contactData.name,
    email: contactData.email,
    company: contactData.company,
    serviceInterest: contactData.serviceInterest,
    submittedAt: contactData.submittedAt,
  });

  // Example implementation with fetch to an email service:
  /*
  try {
    await fetch('https://api.emailservice.com/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.EMAIL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: process.env.NOTIFICATION_EMAIL || 'hello@zelexsoft.com',
        subject: `New Contact Form Submission from ${contactData.name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${contactData.name}</p>
          <p><strong>Email:</strong> ${contactData.email}</p>
          <p><strong>Company:</strong> ${contactData.company || 'Not provided'}</p>
          <p><strong>Service Interest:</strong> ${contactData.serviceInterest || 'Not specified'}</p>
          <p><strong>Message:</strong></p>
          <p>${contactData.message.replace(/\n/g, '<br>')}</p>
          <p><strong>Submitted:</strong> ${contactData.submittedAt}</p>
        `,
      }),
    });
  } catch (error) {
    console.error('Failed to send email notification:', error);
    // Don't fail the entire request if email fails
  }
  */
}

// Validation schema for contact form
function validateContactForm(data: any): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (
    !data.name ||
    typeof data.name !== 'string' ||
    data.name.trim().length < 2
  ) {
    errors.push('Name is required and must be at least 2 characters long');
  }

  if (!data.email || typeof data.email !== 'string') {
    errors.push('Email is required');
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      errors.push('Please provide a valid email address');
    }
  }

  if (
    !data.message ||
    typeof data.message !== 'string' ||
    data.message.trim().length < 10
  ) {
    errors.push('Message is required and must be at least 10 characters long');
  }

  // Optional fields validation
  if (data.company && typeof data.company !== 'string') {
    errors.push('Company name must be a string');
  }

  if (data.serviceInterest && typeof data.serviceInterest !== 'string') {
    errors.push('Service interest must be a string');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// Rate limiting (simple in-memory store - use Redis in production)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5; // 5 requests per window

function checkRateLimit(ip: string): { allowed: boolean; resetTime?: number } {
  const now = Date.now();
  const key = `contact_${ip}`;
  const record = rateLimitStore.get(key);

  if (!record || now > record.resetTime) {
    // Reset or create new record
    rateLimitStore.set(key, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW,
    });
    return { allowed: true };
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return { allowed: false, resetTime: record.resetTime };
  }

  // Increment count
  record.count++;
  rateLimitStore.set(key, record);

  return { allowed: true };
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip =
      request.headers.get('x-forwarded-for') ||
      request.headers.get('x-real-ip') ||
      'unknown';

    // Check rate limit
    const rateLimit = checkRateLimit(ip);
    if (!rateLimit.allowed) {
      const resetTime = rateLimit.resetTime
        ? new Date(rateLimit.resetTime).toISOString()
        : 'unknown';
      return NextResponse.json(
        {
          error: 'Too many requests. Please try again later.',
          resetTime,
        },
        { status: 429 }
      );
    }

    // Parse request body
    const body = await request.json();

    // Validate form data
    const validation = validateContactForm(body);
    if (!validation.isValid) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: validation.errors,
        },
        { status: 400 }
      );
    }

    // Sanitize and prepare data
    const contactData: ContactFormData = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      company: body.company?.trim() || undefined,
      message: body.message.trim(),
      serviceInterest: body.serviceInterest?.trim() || undefined,
    };

    // Add metadata
    const submissionData = {
      ...contactData,
      status: 'new',
      submittedAt: new Date().toISOString(),
      ipAddress: ip,
      userAgent: request.headers.get('user-agent') || 'unknown',
    };

    // Submit to Strapi
    const result = await submitContactForm(submissionData);

    if (result.success) {
      // Send email notification (async, don't wait for it)
      sendEmailNotification({
        ...contactData,
        submittedAt: submissionData.submittedAt,
      }).catch(error => {
        console.error('Email notification failed:', error);
        // Log but don't fail the request
      });

      return NextResponse.json({
        success: true,
        message:
          "Thank you for your message! We'll get back to you within 24 hours.",
        data: {
          id: result.data?.data?.id,
          submittedAt: submissionData.submittedAt,
        },
      });
    } else {
      throw new Error(result.error || 'Failed to submit contact form');
    }
  } catch (error: any) {
    console.error('Contact form submission error:', error);

    // Don't expose internal errors to client
    return NextResponse.json(
      {
        error:
          "We're experiencing technical difficulties. Please try again later or contact us directly.",
        details:
          process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
