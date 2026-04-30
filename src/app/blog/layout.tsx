import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Blog | Empllo",
  description: "Career advice, job search tips, interview prep guides, and industry insights to help you advance your career.",
  keywords: ["career advice", "job tips", "interview prep", "resume tips", "career growth"],
  openGraph: {
    title: "Career Blog | Empllo",
    description: "Career advice, job search tips, and industry insights.",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}