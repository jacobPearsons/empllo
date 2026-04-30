import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hire Talent | Empllo for Employers",
  description: "Post jobs and find exceptional candidates. Empllo offers contingency, retained, and executive search services for companies of all sizes.",
  keywords: ["hire talent", "post a job", "recruiting", "employer", "hiring services", "job posting"],
  openGraph: {
    title: "Hire Talent | Empllo for Employers",
    description: "Post jobs and find exceptional candidates with Empllo's hiring services.",
  },
};

export default function EmployersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}