# Employment Agency Website — Design & Implementation Plan

> **Status:** Brainstorm Complete | **Next:** Production-Ready Implementation  
> **Stack:** React + Next.js + TypeScript + Tailwind CSS + Aceternity UI + 21st.dev

---

## 1. Executive Summary

This document outlines the essential features, design system, and technical architecture for a modern employment agency website. The design philosophy centers on **trust, clarity, and conversion** — helping job seekers find opportunities and employers find talent with minimal friction.

**Key Design Pillars:**
- **Trust-First:** Testimonials, success metrics, and transparent processes
- **Action-Oriented:** Every section drives toward application or contact
- **Modern Aesthetic:** Dark-mode premium feel using Aceternity UI + 21st.dev components
- **Performance:** Static-first, SEO-optimized, accessible

---

## 2. Essential Features (MVP)

### 2.1 Public-Facing Features

| Feature | Priority | Description | UI Reference |
|---------|----------|-------------|--------------|
| **Hero Section** | P0 | Animated gradient background, value proposition, dual CTA (Find Jobs / Hire Talent) | Aceternity: `background-beams`, `hero-highlight` |
| **Job Search** | P0 | Real-time search with filters (location, category, salary, job type) | Aceternity: `floating-navbar`, `input` |
| **Job Listings Grid** | P0 | Card-based layout with hover effects, bookmark, quick-apply | Aceternity: `3d-card`, `hover-border-gradient` |
| **Job Detail Page** | P0 | Full description, requirements, company info, apply button | Aceternity: `timeline`, `card-stack` |
| **Category Browser** | P1 | Visual category cards with iconography | Aceternity: `bento-grid`, `card-hover-effect` |
| **Testimonials** | P1 | Success stories from placed candidates & employers | Aceternity: `animated-testimonials`, `infinite-moving-cards` |
| **Stats/Trust Bar** | P1 | Animated counters (placements made, companies served, etc.) | Aceternity: `number-ticker` |
| **Process Timeline** | P2 | How it works: Apply → Interview → Placement | Aceternity: `timeline`, `steps` |
| **Blog/Resources** | P2 | Career advice, market insights | Aceternity: `blog-card` |
| **Newsletter** | P2 | Email capture for job alerts | Aceternity: `signup-form` |

### 2.2 Employer Portal Features

| Feature | Priority | Description |
|---------|----------|-------------|
| **Employer Hero** | P0 | "Hire Top Talent" messaging with CTA |
| **Service Tiers** | P1 | Pricing/packages (Contingency, Retained, Executive Search) |
| **Case Studies** | P1 | Successful placements by industry |
| **Employer Contact Form** | P0 | Dedicated hiring inquiry form |

### 2.3 User Account Features (Post-MVP)

| Feature | Priority | Description |
|---------|----------|-------------|
| **Candidate Dashboard** | P2 | Saved jobs, application history, profile completion |
| **Resume Upload** | P2 | PDF/DOCX parser + profile auto-fill |
| **Job Alerts** | P2 | Email notifications for matching jobs |
| **Application Tracking** | P2 | Status updates on submitted applications |

---

## 3. Page Structure & Navigation

```
├── / (Home)
│   ├── Hero (Search + CTAs)
│   ├── Featured Jobs
│   ├── Categories
│   ├── How It Works
│   ├── Testimonials
│   ├── Stats Bar
│   └── Footer
├── /jobs (Job Listings)
│   ├── Search & Filters
│   └── Results Grid
├── /jobs/[slug] (Job Detail)
│   ├── Job Description
│   ├── Company Card
│   └── Application Form
├── /employers (Hiring Solutions)
│   ├── Services
│   ├── Case Studies
│   └── Contact Form
├── /about
│   ├── Mission/Values
│   ├── Team
│   └── Stats
└── /blog
    └── Article Grid
```

---

## 4. Design System

### 4.1 Color Palette (Dark Mode Primary)

```css
/* Primary Colors */
--background: #0a0a0a;        /* Deep black */
--surface: #171717;            /* Card backgrounds */
--surface-elevated: #262626;   /* Hover states */

/* Accent Colors */
--accent-primary: #3b82f6;     /* Blue - Trust/Professional */
--accent-secondary: #8b5cf6;   /* Purple - Premium */
--accent-gradient: linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899);

/* Text Colors */
--text-primary: #fafafa;       /* White */
--text-secondary: #a3a3a3;     /* Gray 400 */
--text-muted: #737373;         /* Gray 500 */

/* Semantic */
--success: #22c55e;
--warning: #f59e0b;
--error: #ef4444;
```

### 4.2 Typography

```css
/* Font Stack */
font-family: 'Inter', system-ui, -apple-system, sans-serif;

/* Scale */
--text-xs: 0.75rem;    /* 12px - Captions */
--text-sm: 0.875rem;   /* 14px - Body small */
--text-base: 1rem;     /* 16px - Body */
--text-lg: 1.125rem;   /* 18px - Lead */
--text-xl: 1.25rem;    /* 20px - H4 */
--text-2xl: 1.5rem;    /* 24px - H3 */
--text-3xl: 1.875rem;  /* 30px - H2 */
--text-4xl: 2.25rem;   /* 36px - H1 */
--text-5xl: 3rem;      /* 48px - Display */
--text-6xl: 3.75rem;   /* 60px - Hero */

/* Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### 4.3 Spacing Scale

```css
/* 4px base unit */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
--space-24: 6rem;     /* 96px */
```

### 4.4 Component Primitives

```css
/* Border Radius */
--radius-sm: 0.375rem;   /* 6px - Buttons */
--radius-md: 0.5rem;     /* 8px - Inputs */
--radius-lg: 0.75rem;    /* 12px - Cards */
--radius-xl: 1rem;       /* 16px - Modals */
--radius-full: 9999px;   /* Pills */

/* Shadows (for elevated surfaces) */
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
--shadow-glow: 0 0 20px rgba(59, 130, 246, 0.3);

/* Transitions */
--transition-fast: 150ms ease;
--transition-base: 250ms ease;
--transition-slow: 350ms ease;
```

---

## 5. Aceternity UI Components Integration

### 5.1 Core Components to Use

| Component | Usage | Installation |
|-----------|-------|--------------|
| `background-beams` | Hero section background | `npx aceternity-ui add background-beams` |
| `hero-highlight` | Hero text emphasis | `npx aceternity-ui add hero-highlight` |
| `floating-navbar` | Sticky navigation | `npx aceternity-ui add floating-navbar` |
| `3d-card` | Job listing cards | `npx aceternity-ui add 3d-card` |
| `hover-border-gradient` | Card hover effects | `npx aceternity-ui add hover-border-gradient` |
| `animated-testimonials` | Success stories | `npx aceternity-ui add animated-testimonials` |
| `timeline` | Process steps | `npx aceternity-ui add timeline` |
| `bento-grid` | Category browser | `npx aceternity-ui add bento-grid` |
| `infinite-moving-cards` | Logo carousel / testimonials | `npx aceternity-ui add infinite-moving-cards` |
| `number-ticker` | Animated stats | `npx aceternity-ui add number-ticker` |
| `spotlight` | Feature highlights | `npx aceternity-ui add spotlight` |
| `text-generate-effect` | Loading states | `npx aceternity-ui add text-generate-effect` |
| `card-hover-effect` | Team/employer cards | `npx aceternity-ui add card-hover-effect` |

### 5.2 Animation Strategy

```typescript
// Framer Motion variants for page transitions
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

// Stagger children animation
const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// Scroll-triggered reveal
const scrollReveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.5, ease: "easeOut" }
};
```

---

## 6. 21st.dev Integration

### 6.1 What is 21st.dev?

21st.dev is an **AI Agent Registry and UI Component Marketplace** that provides:
- **v0 Clone UI:** Screenshot-to-code conversion
- **AI Chat Interface (zap):** Conversational UI building
- **Component Library:** Pre-built, production-ready components
- **Figma Import:** Direct design-to-code pipeline
- **Agent Registry:** Discover and deploy AI agents

### 6.2 How to Use for This Project

```bash
# Install 21st.dev CLI
npm install -g @21st.dev/cli

# Initialize project with 21st.dev
21st init employment-agency

# Add components from registry
21st add @aceternity/background-beams
21st add @aceternity/3d-card
21st add @shadcn/button
21st add @shadcn/input

# Or use the AI chat interface to generate sections
21st chat "Create a job search hero section with gradient background"
```

### 6.3 Recommended 21st.dev Workflows

1. **Screenshot Cloning:** Find reference employment sites (Indeed, LinkedIn, Glassdoor), screenshot sections, and use "Clone a Screenshot" to replicate layouts
2. **AI Generation:** Use zap/v0 interface to generate custom components via natural language
3. **Component Mixing:** Combine Aceternity animations with Shadcn UI primitives via 21st.dev registry

---

## 7. Technical Architecture

### 7.1 Tech Stack

```
Framework:        Next.js 15 (App Router)
Language:         TypeScript
Styling:          Tailwind CSS 4
UI Components:    Aceternity UI + Shadcn UI
Animation:        Framer Motion + GSAP
Icons:            Lucide React
Forms:            React Hook Form + Zod
State:            Zustand (client) + Server Actions
Database:         PostgreSQL (Neon) / Supabase
Auth:             NextAuth.js / Clerk
CMS:              Sanity (blog/content)
Search:           Algolia / Meilisearch (job search)
Payments:         Stripe (employer services)
```

### 7.2 Project Structure

```
employment-agency/
├── app/
│   ├── (public)/
│   │   ├── page.tsx              # Home
│   │   ├── jobs/
│   │   │   ├── page.tsx          # Job listings
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # Job detail
│   │   ├── employers/
│   │   │   └── page.tsx          # Hiring solutions
│   │   ├── about/
│   │   │   └── page.tsx
│   │   └── blog/
│   │       ├── page.tsx
│   │       └── [slug]/
│   │           └── page.tsx
│   ├── api/
│   │   ├── jobs/
│   │   ├── applications/
│   │   └── contact/
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                       # Aceternity + Shadcn components
│   ├── sections/                 # Page sections
│   │   ├── hero.tsx
│   │   ├── job-search.tsx
│   │   ├── job-grid.tsx
│   │   ├── categories.tsx
│   │   ├── testimonials.tsx
│   │   ├── stats.tsx
│   │   ├── process.tsx
│   │   └── footer.tsx
│   ├── shared/                   # Reusable components
│   │   ├── navbar.tsx
│   │   ├── job-card.tsx
│   │   ├── category-card.tsx
│   │   └── newsletter.tsx
│   └── forms/                    # Form components
├── lib/
│   ├── utils.ts
│   ├── constants.ts
│   └── validations.ts
├── hooks/
│   ├── use-jobs.ts
│   ├── use-search.ts
│   └── use-scroll.ts
├── types/
│   └── index.ts
├── public/
│   ├── images/
│   └── fonts/
└── next.config.js
```

### 7.3 Data Models

```typescript
// types/index.ts

interface Job {
  id: string;
  title: string;
  slug: string;
  company: Company;
  location: Location;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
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

interface Company {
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

interface Location {
  city: string;
  state: string;
  country: string;
  remote: boolean;
}

interface Application {
  id: string;
  jobId: string;
  candidate: Candidate;
  resume: string;
  coverLetter?: string;
  status: 'applied' | 'reviewing' | 'interview' | 'offer' | 'rejected' | 'hired';
  appliedAt: Date;
}

interface Candidate {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  linkedIn?: string;
  portfolio?: string;
  skills: string[];
  experience: Experience[];
}
```

---

## 8. Key Implementation Details

### 8.1 Job Search Implementation

```typescript
// hooks/use-search.ts
import { useState, useCallback, useMemo } from 'react';
import { useDebounce } from 'use-debounce';

interface SearchFilters {
  query: string;
  location: string;
  category: string;
  type: string;
  salaryMin: number;
  salaryMax: number;
  remote: boolean;
}

export function useJobSearch(jobs: Job[]) {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    location: '',
    category: '',
    type: '',
    salaryMin: 0,
    salaryMax: 500000,
    remote: false
  });

  const [debouncedQuery] = useDebounce(filters.query, 300);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesQuery = !debouncedQuery || 
        job.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        job.company.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(debouncedQuery.toLowerCase()));

      const matchesLocation = !filters.location || 
        job.location.city.toLowerCase().includes(filters.location.toLowerCase());

      const matchesCategory = !filters.category || job.category === filters.category;
      const matchesType = !filters.type || job.type === filters.type;
      const matchesRemote = !filters.remote || job.location.remote;
      const matchesSalary = job.salary.max >= filters.salaryMin && 
                           job.salary.min <= filters.salaryMax;

      return matchesQuery && matchesLocation && matchesCategory && 
             matchesType && matchesRemote && matchesSalary;
    });
  }, [jobs, debouncedQuery, filters]);

  return { filters, setFilters, filteredJobs };
}
```

### 8.2 Job Card Component

```tsx
// components/shared/job-card.tsx
'use client';

import { motion } from 'framer-motion';
import { CardBody, CardContainer, CardItem } from '@/components/ui/3d-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bookmark, MapPin, Clock, DollarSign } from 'lucide-react';
import { Job } from '@/types';

interface JobCardProps {
  job: Job;
  index: number;
}

export function JobCard({ job, index }: JobCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <CardContainer className="inter-var">
        <CardBody className="bg-surface relative group/card border border-white/[0.1] w-full h-auto rounded-xl p-6 hover:shadow-glow transition-all duration-300">
          <CardItem translateZ="50" className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <img 
                src={job.company.logo} 
                alt={job.company.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold text-white">{job.title}</h3>
                <p className="text-sm text-text-secondary">{job.company.name}</p>
              </div>
            </div>
            <button className="text-text-muted hover:text-accent-primary transition-colors">
              <Bookmark className="w-5 h-5" />
            </button>
          </CardItem>

          <CardItem translateZ="40" className="flex flex-wrap gap-2 mb-4">
            <Badge variant="outline" className="border-white/10 text-text-secondary">
              <MapPin className="w-3 h-3 mr-1" />
              {job.location.remote ? 'Remote' : job.location.city}
            </Badge>
            <Badge variant="outline" className="border-white/10 text-text-secondary">
              <Clock className="w-3 h-3 mr-1" />
              {job.type}
            </Badge>
            <Badge variant="outline" className="border-accent-primary/30 text-accent-primary">
              <DollarSign className="w-3 h-3 mr-1" />
              {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()}
            </Badge>
          </CardItem>

          <CardItem translateZ="30" className="text-sm text-text-secondary mb-4 line-clamp-2">
            {job.description}
          </CardItem>

          <CardItem translateZ="20" className="flex items-center justify-between mt-auto">
            <span className="text-xs text-text-muted">
              Posted {formatDistanceToNow(job.postedAt)} ago
            </span>
            <Button 
              size="sm" 
              className="bg-accent-primary hover:bg-accent-primary/90 text-white"
            >
              Apply Now
            </Button>
          </CardItem>
        </CardBody>
      </CardContainer>
    </motion.div>
  );
}
```

### 8.3 Hero Section with Aceternity

```tsx
// components/sections/hero.tsx
'use client';

import { BackgroundBeams } from '@/components/ui/background-beams';
import { HeroHighlight, Highlight } from '@/components/ui/hero-highlight';
import { motion } from 'framer-motion';
import { Search, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <BackgroundBeams className="absolute inset-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <HeroHighlight>
          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Find Your <Highlight>Dream Career</Highlight>  
            <br />
            Or <Highlight>Top Talent</Highlight>
          </motion.h1>
        </HeroHighlight>

        <motion.p 
          className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Connecting exceptional talent with world-class opportunities. 
          Your next career move or perfect hire starts here.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Button 
            size="lg" 
            className="bg-accent-primary hover:bg-accent-primary/90 text-white px-8 py-6 text-lg"
          >
            <Search className="w-5 h-5 mr-2" />
            Find Jobs
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg"
          >
            <Building2 className="w-5 h-5 mr-2" />
            Hire Talent
          </Button>
        </motion.div>

        {/* Search Bar */}
        <motion.div 
          className="mt-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="relative bg-surface/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex items-center">
            <Search className="w-5 h-5 text-text-muted ml-4" />
            <input 
              type="text"
              placeholder="Job title, keywords, or company..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-text-muted px-4 py-3"
            />
            <Button className="bg-accent-primary hover:bg-accent-primary/90">
              Search
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

---

## 9. Responsive Breakpoints

```css
/* Tailwind Config */
screens: {
  'sm': '640px',   /* Mobile landscape */
  'md': '768px',   /* Tablet */
  'lg': '1024px',  /* Desktop */
  'xl': '1280px',  /* Large desktop */
  '2xl': '1536px', /* Ultra-wide */
}
```

### Mobile-First Considerations:
- **Job Cards:** Single column on mobile, 2-col on tablet, 3-col on desktop
- **Search:** Full-width with stacked filters on mobile
- **Navigation:** Hamburger menu with slide-out drawer
- **Hero:** Reduced padding, smaller typography, stacked CTAs
- **Tables:** Horizontal scroll or card conversion for job listings

---

## 10. SEO & Performance Strategy

### 10.1 SEO Checklist

```typescript
// app/layout.tsx metadata
export const metadata = {
  title: {
    default: 'Empllo | Find Your Dream Job or Hire Top Talent',
    template: '%s | Empllo'
  },
  description: 'Leading employment agency connecting candidates with top employers. Search jobs, post openings, and advance your career.',
  keywords: ['jobs', 'employment', 'hiring', 'career', 'recruitment', 'job search'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Empllo',
    images: ['/og-image.jpg']
  },
  twitter: {
    card: 'summary_large_image',
    site: '@empllo'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://empllo.com'
  }
};
```

### 10.2 Performance Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| **LCP** | < 2.5s | Image optimization, hero lazy loading |
| **FID** | < 100ms | Code splitting, minimal JS |
| **CLS** | < 0.1 | Fixed dimensions, font preloading |
| **TTFB** | < 600ms | Edge deployment, caching |
| **FCP** | < 1.8s | Critical CSS inline, preconnect |

### 10.3 Optimization Techniques

```typescript
// next.config.js
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { hostname: 'images.unsplash.com' },
      { hostname: 'logo.clearbit.com' }
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion']
  },
  compress: true,
  poweredByHeader: false
};
```

---

## 11. Accessibility Requirements

### 11.1 WCAG 2.1 AA Compliance

- **Color Contrast:** Minimum 4.5:1 for normal text, 3:1 for large text
- **Keyboard Navigation:** All interactive elements focusable and operable
- **Screen Readers:** ARIA labels, semantic HTML, alt text for images
- **Motion:** Respect `prefers-reduced-motion` media query
- **Forms:** Label associations, error messaging, focus indicators

```typescript
// Accessibility hook
export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return reducedMotion;
}
```

---

## 12. Implementation Roadmap

### Phase 1: Foundation (Week 1)
- [ ] Initialize Next.js project with TypeScript + Tailwind
- [ ] Install Aceternity UI components (background-beams, 3d-card, floating-navbar)
- [ ] Set up 21st.dev integration
- [ ] Configure design system (colors, typography, spacing)
- [ ] Create base layout + navigation
- [ ] Set up CI/CD (Vercel)

### Phase 2: Core Pages (Week 2)
- [ ] Hero section with search
- [ ] Job listings page with filters
- [ ] Job detail page
- [ ] Category browser
- [ ] Footer + newsletter

### Phase 3: Content & Polish (Week 3)
- [ ] Testimonials section
- [ ] Stats/trust bar
- [ ] Process timeline
- [ ] Employer page
- [ ] About page
- [ ] Blog structure

### Phase 4: Backend Integration (Week 4)
- [ ] Database schema (PostgreSQL/Supabase)
- [ ] Job API endpoints
- [ ] Search functionality (Algolia)
- [ ] Application form + storage
- [ ] Admin dashboard (basic)

### Phase 5: Launch Prep (Week 5)
- [ ] SEO optimization
- [ ] Performance audit
- [ ] Accessibility audit
- [ ] Content population
- [ ] Analytics setup (Plausible/GA4)
- [ ] Launch 🚀

---

## 13. Dependencies

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "typescript": "^5.5.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/postcss": "^4.0.0",
    "framer-motion": "^11.0.0",
    "gsap": "^3.12.0",
    "lucide-react": "^0.400.0",
    "@radix-ui/react-*": "latest",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0",
    "zod": "^3.23.0",
    "react-hook-form": "^7.51.0",
    "@hookform/resolvers": "^3.4.0",
    "zustand": "^4.5.0",
    "date-fns": "^3.6.0",
    "use-debounce": "^10.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "^15.0.0",
    "prettier": "^3.2.0",
    "prettier-plugin-tailwindcss": "^0.6.0"
  }
}
```

---

## 14. Commands Reference

```bash
# Project Setup
npx create-next-app@latest employment-agency --typescript --tailwind --app

# Aceternity UI
npx shadcn-ui@latest init
npx aceternity-ui add background-beams hero-highlight 3d-card floating-navbar
npx aceternity-ui add animated-testimonials timeline bento-grid infinite-moving-cards
npx aceternity-ui add number-ticker spotlight card-hover-effect hover-border-gradient

# 21st.dev
npm install -g @21st.dev/cli
21st init
21st add @aceternity/background-beams

# Development
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # ESLint check
npm run type-check   # TypeScript check

# Deployment
vercel               # Deploy to Vercel
```

---

## 15. Appendix: Component Gallery

### Aceternity Components Used

| Component | Visual Description | File |
|-----------|-------------------|------|
| `background-beams` | Animated gradient beams rising from bottom | `components/ui/background-beams.tsx` |
| `hero-highlight` | Text with moving gradient underline | `components/ui/hero-highlight.tsx` |
| `3d-card` | Card with mouse-tracking 3D tilt | `components/ui/3d-card.tsx` |
| `floating-navbar` | Glassmorphic sticky nav | `components/ui/floating-navbar.tsx` |
| `animated-testimonials` | Auto-scrolling testimonial cards | `components/ui/animated-testimonials.tsx` |
| `timeline` | Vertical step progression | `components/ui/timeline.tsx` |
| `bento-grid` | Masonry-style category grid | `components/ui/bento-grid.tsx` |
| `infinite-moving-cards` | Infinite scroll marquee | `components/ui/infinite-moving-cards.tsx` |
| `number-ticker` | Animated counting numbers | `components/ui/number-ticker.tsx` |
| `spotlight` | Mouse-following radial gradient | `components/ui/spotlight.tsx` |

---

## 16. Notes & References

- **Aceternity UI:** https://ui.aceternity.com — Premium animation components
- **21st.dev:** https://21st.dev — AI-powered component marketplace & v0 clone
- **Shadcn UI:** https://ui.shadcn.com — Accessible component primitives
- **Next.js:** https://nextjs.org — React framework
- **Tailwind CSS:** https://tailwindcss.com — Utility-first CSS
- **Framer Motion:** https://www.framer.com/motion — React animation library

---

*Document Version: 1.0*  
*Last Updated: 2026-04-30*  
*Next Review: Pre-Implementation Kickoff*
