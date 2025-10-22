import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the incoming data
    const { name, value, rating, delta, id, url, timestamp } = body;

    if (!name || typeof value !== 'number') {
      return NextResponse.json(
        { error: 'Invalid metric data' },
        { status: 400 }
      );
    }

    // In production, you would send this data to your analytics service
    // Examples: Google Analytics, DataDog, New Relic, custom database, etc.

    // For now, we'll just log it (in production, remove console.log)
    console.log('Web Vitals Metric:', {
      name,
      value,
      rating,
      delta,
      id,
      url,
      timestamp: new Date(timestamp).toISOString(),
      userAgent: request.headers.get('user-agent'),
      ip:
        request.headers.get('x-forwarded-for') ||
        request.headers.get('x-real-ip') ||
        'unknown',
    });

    // Example: Send to external analytics service
    if (process.env.ANALYTICS_ENDPOINT) {
      try {
        await fetch(process.env.ANALYTICS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.ANALYTICS_API_KEY}`,
          },
          body: JSON.stringify({
            metric: name,
            value,
            rating,
            delta,
            sessionId: id,
            page: url,
            timestamp,
            userAgent: request.headers.get('user-agent'),
          }),
        });
      } catch (error) {
        console.error('Failed to send to analytics service:', error);
      }
    }

    // Example: Store in database (uncomment and configure as needed)
    /*
    if (process.env.DATABASE_URL) {
      // Store in your database
      await db.webVitals.create({
        data: {
          name,
          value,
          rating,
          delta,
          sessionId: id,
          url,
          timestamp: new Date(timestamp),
          userAgent: request.headers.get('user-agent'),
        },
      });
    }
    */

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error processing web vitals:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Handle preflight requests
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
