'use server';

import { db, Application } from '@/lib/db';

export async function submitApplication(data: {
  jobId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone?: string;
  resumeUrl?: string;
  coverLetter?: string;
  linkedIn?: string;
}): Promise<Application> {
  // Verify job exists
  const job = db.getJobById(data.jobId);
  if (!job) {
    throw new Error('Job not found');
  }
  
  return db.addApplication(data);
}

export async function getApplicationsByJobId(jobId: string): Promise<Application[]> {
  return db.getApplicationsByJobId(jobId);
}

export async function getAllApplications(): Promise<Application[]> {
  return db.getAllApplications();
}