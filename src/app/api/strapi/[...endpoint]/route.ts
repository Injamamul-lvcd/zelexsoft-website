import { NextRequest, NextResponse } from 'next/server';
import {
  fetchFromStrapi,
  transformStrapiContent,
  transformMediaUrls,
} from '@/lib/strapi';

// Handle GET requests to Strapi API
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ endpoint: string[] }> }
) {
  try {
    const resolvedParams = await params;
    const endpoint = resolvedParams.endpoint.join('/');
    const searchParams = request.nextUrl.searchParams;

    // Convert URLSearchParams to object
    const queryParams: Record<string, any> = {};
    searchParams.forEach((value, key) => {
      // Handle JSON parameters
      if (key === 'populate' || key === 'filters' || key === 'sort') {
        try {
          queryParams[key] = JSON.parse(value);
        } catch {
          queryParams[key] = value;
        }
      } else {
        queryParams[key] = value;
      }
    });

    const response = await fetchFromStrapi(endpoint, queryParams);
    const transformed = transformStrapiContent(response as any);
    const withMediaUrls = transformMediaUrls(transformed);

    return NextResponse.json(withMediaUrls);
  } catch (error: any) {
    console.error('API route error:', error);

    return NextResponse.json(
      {
        error: error.message || 'Internal server error',
        status: error.status || 500,
      },
      { status: error.status || 500 }
    );
  }
}

// Handle POST requests (for form submissions)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ endpoint: string[] }> }
) {
  try {
    const resolvedParams = await params;
    const endpoint = resolvedParams.endpoint.join('/');
    const body = await request.json();

    // Only allow specific endpoints for POST requests
    const allowedPostEndpoints = [
      'contact-submissions',
      'newsletter-subscriptions',
    ];
    if (!allowedPostEndpoints.includes(endpoint)) {
      return NextResponse.json(
        { error: 'Endpoint not allowed for POST requests' },
        { status: 403 }
      );
    }

    const response = await fetch(
      `${process.env.STRAPI_API_URL}/api/${endpoint}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.STRAPI_API_TOKEN && {
            Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
          }),
        },
        body: JSON.stringify(body),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('API route POST error:', error);

    return NextResponse.json(
      {
        error: error.message || 'Internal server error',
        status: error.status || 500,
      },
      { status: error.status || 500 }
    );
  }
}
