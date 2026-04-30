import { HeroSection } from "@/components/sections/hero";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <Footer />
    </main>
  );
}