import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const jobId = searchParams.get('jobId');
  
  const applications = jobId
    ? db.getApplicationsByJobId(jobId)
    : db.getAllApplications();
  
  return NextResponse.json({
    success: true,
    data: applications,
    count: applications.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['jobId', 'candidateName', 'candidateEmail'];
    const missingFields = requiredFields.filter(field => !body[field]);
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { success: false, error: `Missing required fields: ${missingFields.join(', ')}` },
        { status: 400 }
      );
    }
    
    // Verify job exists
    const job = db.getJobById(body.jobId);
    if (!job) {
      return NextResponse.json(
        { success: false, error: 'Job not found' },
        { status: 404 }
      );
    }
    
    const newApplication = db.addApplication({
      jobId: body.jobId,
      candidateName: body.candidateName,
      candidateEmail: body.candidateEmail,
      candidatePhone: body.candidatePhone,
      resumeUrl: body.resumeUrl,
      coverLetter: body.coverLetter,
      linkedIn: body.linkedIn,
    });
    
    return NextResponse.json({
      success: true,
      data: newApplication,
    }, { status: 201 });
  } catch (error) {
    console.error('Error submitting application:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}