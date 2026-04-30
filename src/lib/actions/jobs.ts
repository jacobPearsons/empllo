'use server';

import { db } from '@/lib/db';
import type { Job } from '@/types';

export async function getJobs(filters?: {
  query?: string;
  category?: string;
  type?: string;
  remoteOnly?: boolean;
}): Promise<Job[]> {
  if (filters && (filters.query || filters.category || filters.type || filters.remoteOnly)) {
    return db.searchJobs(filters);
  }
  return db.getAllJobs();
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  const job = db.getJobBySlug(slug);
  return job || null;
}

export async function getJobById(id: string): Promise<Job | null> {
  const job = db.getJobById(id);
  return job || null;
}

export async function createJob(data: {
  title: string;
  company: {
    id: string;
    name: string;
    slug: string;
    logo: string;
    website: string;
    description: string;
    industry: string;
    size: '1-10' | '11-50' | '51-200' | '201-500' | '500+';
    location: { city: string; state: string; country: string; remote: boolean };
  };
  location: { city: string; state: string; country: string; remote: boolean };
  type: 'full-time' | 'part-time' | 'contract' | 'remote' | 'internship';
  salary: { min: number; max: number; currency: string; period: 'hourly' | 'monthly' | 'yearly' };
  category: string;
  tags: string[];
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  featured: boolean;
}): Promise<Job> {
  return db.addJob({
    ...data,
    slug: data.title.toLowerCase().replace(/\s+/g, '-'),
  });
}