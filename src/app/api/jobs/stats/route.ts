import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // In a real app, this would calculate from database
    const stats = {
      totalJobs: 3,
      exceptionalJobs: 2,
      appliedJobs: 0,
      recentJobs: 3
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}

