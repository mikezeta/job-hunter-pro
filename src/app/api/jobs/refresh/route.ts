import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // In a real app, this would trigger job scraping
    console.log('Job refresh triggered');
    
    return NextResponse.json({ 
      message: 'Job refresh initiated successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error refreshing jobs:', error);
    return NextResponse.json(
      { error: 'Failed to refresh jobs' },
      { status: 500 }
    );
  }
}

