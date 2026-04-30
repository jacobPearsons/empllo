export interface Job {
  id: string;
  title: string;
  slug: string;
  company: Company;
  location: Location;
  type: 'full-time' | 'part-time' | 'contract' | 'remote' | 'internship';
  salary: {
    min: number;
    max: number;
    currency: string;
    period: 'hourly' | 'monthly' | 'yearly';
  };
  category: string;
  tags: string[];
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  postedAt: Date;
  expiresAt: Date;
  featured: boolean;
  status: 'active' | 'paused' | 'closed';
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  logo: string;
  website: string;
  description: string;
  industry: string;
  size: '1-10' | '11-50' | '51-200' | '201-500' | '500+';
  location: Location;
}

export interface Location {
  city: string;
  state: string;
  country: string;
  remote: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  jobCount: number;
  description: string;
}

export const jobCategories: Category[] = [
  { id: '1', name: 'Technology', slug: 'technology', icon: 'Code', jobCount: 1240, description: 'Software, IT, Data Science' },
  { id: '2', name: 'Design', slug: 'design', icon: 'Palette', jobCount: 480, description: 'UI/UX, Graphic, Product Design' },
  { id: '3', name: 'Marketing', slug: 'marketing', icon: 'TrendingUp', jobCount: 620, description: 'Digital, Content, Brand Marketing' },
  { id: '4', name: 'Sales', slug: 'sales', icon: 'Target', jobCount: 380, description: 'B2B, SaaS, Enterprise Sales' },
  { id: '5', name: 'Finance', slug: 'finance', icon: 'DollarSign', jobCount: 290, description: 'Banking, Investment, Accounting' },
  { id: '6', name: 'Healthcare', slug: 'healthcare', icon: 'Heart', jobCount: 350, description: 'Medical, Nursing, Pharma' },
  { id: '7', name: 'Education', slug: 'education', icon: 'GraduationCap', jobCount: 220, description: 'Teaching, Training, EdTech' },
  { id: '8', name: 'Engineering', slug: 'engineering', icon: 'Cpu', jobCount: 890, description: 'Mechanical, Civil, Electrical' },
];

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    slug: 'senior-frontend-developer',
    company: {
      id: '1',
      name: 'TechCorp',
      slug: 'techcorp',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      website: 'https://techcorp.com',
      description: 'Leading tech company',
      industry: 'Technology',
      size: '500+',
      location: { city: 'San Francisco', state: 'CA', country: 'USA', remote: false }
    },
    location: { city: 'San Francisco', state: 'CA', country: 'USA', remote: false },
    type: 'full-time',
    salary: { min: 150000, max: 200000, currency: 'USD', period: 'yearly' },
    category: 'technology',
    tags: ['React', 'TypeScript', 'Next.js'],
    description: 'We are looking for an experienced Frontend Developer to join our team and help build modern web applications.',
    requirements: ['5+ years of React experience', 'TypeScript proficiency', 'Experience with Next.js'],
    responsibilities: ['Build and maintain web applications', 'Collaborate with design team', 'Mentor junior developers'],
    benefits: ['Health insurance', '401k', 'Remote work', 'Unlimited PTO'],
    postedAt: new Date('2026-04-25'),
    expiresAt: new Date('2026-05-25'),
    featured: true,
    status: 'active'
  },
  {
    id: '2',
    title: 'UX Designer',
    slug: 'ux-designer',
    company: {
      id: '2',
      name: 'DesignStudio',
      slug: 'designstudio',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      website: 'https://designstudio.com',
      description: 'Award-winning design agency',
      industry: 'Design',
      size: '51-200',
      location: { city: 'New York', state: 'NY', country: 'USA', remote: true }
    },
    location: { city: 'Remote', state: '', country: 'USA', remote: true },
    type: 'full-time',
    salary: { min: 100000, max: 140000, currency: 'USD', period: 'yearly' },
    category: 'design',
    tags: ['Figma', 'User Research', 'Prototyping'],
    description: 'Join our design team to create beautiful and intuitive user experiences for our clients.',
    requirements: ['3+ years UX experience', 'Figma proficiency', 'Portfolio required'],
    responsibilities: ['Create wireframes and prototypes', 'Conduct user research', 'Collaborate with developers'],
    benefits: ['Health insurance', 'Flexible hours', 'Learning budget'],
    postedAt: new Date('2026-04-28'),
    expiresAt: new Date('2026-05-28'),
    featured: false,
    status: 'active'
  },
  {
    id: '3',
    title: 'Marketing Manager',
    slug: 'marketing-manager',
    company: {
      id: '3',
      name: 'GrowthLabs',
      slug: 'growthlabs',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      website: 'https://growthlabs.io',
      description: 'Fast-growing startup',
      industry: 'Marketing',
      size: '11-50',
      location: { city: 'Austin', state: 'TX', country: 'USA', remote: false }
    },
    location: { city: 'Austin', state: 'TX', country: 'USA', remote: false },
    type: 'full-time',
    salary: { min: 80000, max: 120000, currency: 'USD', period: 'yearly' },
    category: 'marketing',
    tags: ['SEO', 'Content', 'Analytics'],
    description: 'Looking for a creative Marketing Manager to lead our marketing initiatives and drive growth.',
    requirements: ['4+ years marketing experience', 'SEO knowledge', 'Data-driven mindset'],
    responsibilities: ['Plan and execute marketing campaigns', 'Manage social media', 'Analyze campaign performance'],
    benefits: ['Equity', 'Unlimited PTO', 'Remote friendly'],
    postedAt: new Date('2026-04-20'),
    expiresAt: new Date('2026-05-20'),
    featured: true,
    status: 'active'
  },
  {
    id: '4',
    title: 'Backend Engineer',
    slug: 'backend-engineer',
    company: {
      id: '4',
      name: 'DataFlow',
      slug: 'dataflow',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      website: 'https://dataflow.io',
      description: 'Data infrastructure company',
      industry: 'Technology',
      size: '201-500',
      location: { city: 'Seattle', state: 'WA', country: 'USA', remote: true }
    },
    location: { city: 'Remote', state: '', country: 'USA', remote: true },
    type: 'full-time',
    salary: { min: 140000, max: 180000, currency: 'USD', period: 'yearly' },
    category: 'technology',
    tags: ['Node.js', 'Python', 'PostgreSQL'],
    description: 'Build scalable backend services for our data platform.',
    requirements: ['5+ years backend experience', 'Python or Node.js', 'Cloud infrastructure'],
    responsibilities: ['Design and implement APIs', 'Optimize database queries', 'Mentor team members'],
    benefits: ['Stock options', 'Health insurance', 'Home office budget'],
    postedAt: new Date('2026-04-22'),
    expiresAt: new Date('2026-05-22'),
    featured: false,
    status: 'active'
  },
  {
    id: '5',
    title: 'Product Manager',
    slug: 'product-manager',
    company: {
      id: '5',
      name: 'InnovateCo',
      slug: 'innovateco',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      website: 'https://innovate.co',
      description: 'Innovation-driven company',
      industry: 'Technology',
      size: '51-200',
      location: { city: 'Boston', state: 'MA', country: 'USA', remote: false }
    },
    location: { city: 'Boston', state: 'MA', country: 'USA', remote: false },
    type: 'full-time',
    salary: { min: 120000, max: 160000, currency: 'USD', period: 'yearly' },
    category: 'technology',
    tags: ['Strategy', 'Agile', 'Analytics'],
    description: 'Lead product strategy and execution for our flagship product.',
    requirements: ['5+ years PM experience', 'Technical background', 'Strong communication'],
    responsibilities: ['Define product roadmap', 'Work with engineering', 'Drive customer insights'],
    benefits: ['Health insurance', '401k', 'Stock options'],
    postedAt: new Date('2026-04-26'),
    expiresAt: new Date('2026-05-26'),
    featured: true,
    status: 'active'
  },
  {
    id: '6',
    title: 'DevOps Engineer',
    slug: 'devops-engineer',
    company: {
      id: '6',
      name: 'CloudNine',
      slug: 'cloudnine',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      website: 'https://cloudnine.dev',
      description: 'Cloud infrastructure provider',
      industry: 'Technology',
      size: '201-500',
      location: { city: 'Denver', state: 'CO', country: 'USA', remote: true }
    },
    location: { city: 'Remote', state: '', country: 'USA', remote: true },
    type: 'full-time',
    salary: { min: 130000, max: 170000, currency: 'USD', period: 'yearly' },
    category: 'technology',
    tags: ['AWS', 'Kubernetes', 'Terraform'],
    description: 'Help us build and maintain our cloud infrastructure.',
    requirements: ['4+ years DevOps experience', 'AWS certification', 'Kubernetes expertise'],
    responsibilities: ['Manage cloud infrastructure', 'CI/CD pipelines', 'Infrastructure as code'],
    benefits: ['Remote work', 'Health insurance', 'Learning budget'],
    postedAt: new Date('2026-04-24'),
    expiresAt: new Date('2026-05-24'),
    featured: false,
    status: 'active'
  }
];