import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse Jobs | Empllo",
  description: "Search and browse thousands of job openings. Find full-time, part-time, remote jobs in Technology, Design, Marketing, and more.",
  keywords: ["jobs", "job listings", "find jobs", "browse jobs", "hiring", "employment"],
  openGraph: {
    title: "Browse Jobs | Empllo",
    description: "Search and browse thousands of job openings from top companies.",
  },
};

export default function JobsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}