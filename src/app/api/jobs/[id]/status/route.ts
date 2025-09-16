import { NextRequest, NextResponse } from 'next/server';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { status } = await request.json();
    const { id: jobId } = await params;

    // In a real app, this would update the database
    console.log(`Updating job ${jobId} status to ${status}`);

    return NextResponse.json({ 
      message: 'Job status updated successfully',
      jobId,
      status
    });
  } catch (error) {
    console.error('Error updating job status:', error);
    return NextResponse.json(
      { error: 'Failed to update job status' },
      { status: 500 }
    );
  }
}

