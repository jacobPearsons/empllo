import { HeroSection } from "@/components/sections/hero";
import { CategoriesSection } from "@/components/sections/categories";
import { FeaturedJobsSection } from "@/components/sections/featured-jobs";
import { NewsletterSection } from "@/components/sections/newsletter";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <CategoriesSection />
      <FeaturedJobsSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}