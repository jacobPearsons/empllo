import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FloatingNavbar } from "@/components/ui/floating-navbar";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Empllo | Find Your Dream Job or Hire Top Talent",
    template: "%s | Empllo",
  },
  description:
    "Leading employment agency connecting candidates with top employers. Search jobs, post openings, and advance your career.",
  keywords: [
    "jobs",
    "employment",
    "hiring",
    "career",
    "recruitment",
    "job search",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Empllo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} bg-black text-white antialiased`}>
        <FloatingNavbar />
        {children}
      </body>
    </html>
  );
}