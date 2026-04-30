import { NextRequest, NextResponse } from 'next/server';
import { db, JobFilters } from '@/lib/db';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  
  const query = searchParams.get('query') || undefined;
  const category = searchParams.get('category') || undefined;
  const type = searchParams.get('type') || undefined;
  const remoteOnly = searchParams.get('remoteOnly') === 'true';
  
  const filters: JobFilters = {
    query,
    category,
    type,
    remoteOnly,
  };
  
  const jobs = query || category || type || remoteOnly
    ? db.searchJobs(filters)
    : db.getAllJobs();
  
  return NextResponse.json({
    success: true,
    data: jobs,
    count: jobs.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['title', 'company', 'location', 'type', 'salary', 'category', 'description'];
    const missingFields = requiredFields.filter(field => !body[field]);
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { success: false, error: `Missing required fields: ${missingFields.join(', ')}` },
        { status: 400 }
      );
    }
    
    const newJob = db.addJob({
      title: body.title,
      slug: body.title.toLowerCase().replace(/\s+/g, '-'),
      company: body.company,
      location: body.location,
      type: body.type,
      salary: body.salary,
      category: body.category,
      tags: body.tags || [],
      description: body.description,
      requirements: body.requirements || [],
      responsibilities: body.responsibilities || [],
      benefits: body.benefits || [],
      featured: body.featured || false,
    });
    
    return NextResponse.json({
      success: true,
      data: newJob,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating job:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create job' },
      { status: 500 }
    );
  }
}