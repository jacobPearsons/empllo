import { HeroSection } from "@/components/sections/hero";
import { StatsSection } from "@/components/sections/stats";
import { CategoriesSection } from "@/components/sections/categories";
import { ProcessSection } from "@/components/sections/process";
import { FeaturedJobsSection } from "@/components/sections/featured-jobs";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { NewsletterSection } from "@/components/sections/newsletter";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <StatsSection />
      <CategoriesSection />
      <ProcessSection />
      <FeaturedJobsSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}