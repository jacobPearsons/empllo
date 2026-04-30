import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FloatingNavbar } from "@/components/ui/floating-navbar";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://empllo.com'),
  title: {
    default: "Empllo | Find Your Dream Job or Hire Top Talent",
    template: "%s | Empllo",
  },
  description:
    "Leading employment agency connecting candidates with top employers. Search thousands of jobs, post openings, and advance your career. Find remote jobs, full-time positions, and more.",
  keywords: [
    "jobs",
    "employment",
    "hiring",
    "career",
    "recruitment",
    "job search",
    "remote jobs",
    "full-time jobs",
    "part-time jobs",
    "job listings",
    "hiring talent",
    "recruitment agency",
    "job openings",
    "apply for jobs",
    "find employees",
  ],
  authors: [{ name: "Empllo" }],
  creator: "Empllo",
  publisher: "Empllo",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://empllo.com",
    siteName: "Empllo",
    title: "Empllo | Find Your Dream Job or Hire Top Talent",
    description:
      "Leading employment agency connecting candidates with top employers. Search thousands of jobs and find your perfect career match.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Empllo - Find Your Dream Job",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Empllo | Find Your Dream Job or Hire Top Talent",
    description:
      "Leading employment agency connecting candidates with top employers.",
    images: ["/og-image.png"],
    creator: "@empllo",
  },
  alternates: {
    canonical: "https://empllo.com",
    languages: {
      en: "https://empllo.com",
    },
  },
  category: "employment",
  classification: "Job Board",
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