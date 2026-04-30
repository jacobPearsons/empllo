import { Job, mockJobs, Category, jobCategories, Company, Location } from '@/types';

// In-memory database simulation
// Replace with actual database (Supabase/PostgreSQL) in production

class Database {
  private jobs: Job[] = [...mockJobs];
  private applications: Application[] = [];
  private contacts: Contact[] = [];

  // Jobs
  getAllJobs(): Job[] {
    return this.jobs;
  }

  getJobBySlug(slug: string): Job | undefined {
    return this.jobs.find(j => j.slug === slug);
  }

  getJobById(id: string): Job | undefined {
    return this.jobs.find(j => j.id === id);
  }

  searchJobs(filters: JobFilters): Job[] {
    return this.jobs.filter(job => {
      if (filters.query) {
        const q = filters.query.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(q);
        const matchesCompany = job.company.name.toLowerCase().includes(q);
        const matchesTags = job.tags.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCompany && !matchesTags) return false;
      }
      if (filters.category && job.category !== filters.category) return false;
      if (filters.type && job.type !== filters.type) return false;
      if (filters.remoteOnly && !job.location.remote) return false;
      return true;
    });
  }

  addJob(job: Omit<Job, 'id' | 'postedAt' | 'expiresAt' | 'status'>): Job {
    const newJob: Job = {
      ...job,
      id: String(this.jobs.length + 1),
      postedAt: new Date(),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      status: 'active',
    };
    this.jobs.push(newJob);
    return newJob;
  }

  // Applications
  getAllApplications(): Application[] {
    return this.applications;
  }

  getApplicationsByJobId(jobId: string): Application[] {
    return this.applications.filter(a => a.jobId === jobId);
  }

  addApplication(app: Omit<Application, 'id' | 'appliedAt' | 'status'>): Application {
    const newApp: Application = {
      ...app,
      id: String(this.applications.length + 1),
      appliedAt: new Date(),
      status: 'applied',
    };
    this.applications.push(newApp);
    return newApp;
  }

  // Contacts
  getAllContacts(): Contact[] {
    return this.contacts;
  }

  addContact(contact: Omit<Contact, 'id' | 'createdAt'>): Contact {
    const newContact: Contact = {
      ...contact,
      id: String(this.contacts.length + 1),
      createdAt: new Date(),
    };
    this.contacts.push(newContact);
    return newContact;
  }

  // Categories
  getAllCategories(): Category[] {
    return jobCategories;
  }
}

export interface JobFilters {
  query?: string;
  category?: string;
  type?: string;
  remoteOnly?: boolean;
  minSalary?: number;
  maxSalary?: number;
}

export interface Application {
  id: string;
  jobId: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone?: string;
  resumeUrl?: string;
  coverLetter?: string;
  linkedIn?: string;
  appliedAt: Date;
  status: 'applied' | 'reviewing' | 'interview' | 'offer' | 'rejected' | 'hired';
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
  createdAt: Date;
}

// Singleton instance
export const db = new Database();