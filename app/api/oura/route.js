import { NextResponse } from 'next/server';

/**
 * Oura API endpoint - fetches Oura Ring data
 * In production, this would call the Oura API with user's access token
 * For demo, returns mock data matching the expected structure
 */
export async function GET() {
  try {
    // In production: fetch from Oura API using OURA_ACCESS_TOKEN
    // const response = await fetch('https://api.ouraring.com/v2/usercollection/daily_readiness', {
    //   headers: { Authorization: `Bearer ${process.env.OURA_ACCESS_TOKEN}` }
    // });
    // const data = await response.json();

    // Mock data matching the expected structure
    const mockData = {
      readiness: 71,
      sleep: 83,
      resilience: null,
      trend: 'improving',
      insight: 'Readiness is good, sleep quality is excellent',
      recommendation: 'Go 100% - body is ready for intense workout',
      last_updated: new Date().toISOString(),
      sleep_trend: [78, 81, 83],
      readiness_trend: [65, 68, 71],
    };

    return NextResponse.json(mockData);
  } catch (error) {
    console.error('Oura API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch Oura data' },
      { status: 500 }
    );
  }
}
