import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function GET(req: NextRequest) {
  try {
    const date = req.nextUrl.searchParams.get('date') || new Date().toISOString().split('T')[0];
    const apiKey = process.env.NASA_API_KEY || '';

    if (!apiKey) {
      return NextResponse.json({ error: 'NASA API key not configured' }, { status: 500 });
    }

    const response = await axios.get('https://api.nasa.gov/planetary/apod', {
      params: { api_key: apiKey, date },
    });

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('NASA API error:', error.message);
    return NextResponse.json(
      { error: 'Failed to fetch NASA APOD' },
      { status: error.response?.status || 500 }
    );
  }
}
