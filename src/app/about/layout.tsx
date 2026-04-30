import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Empllo",
  description: "Learn about Empllo's mission to transform how people find jobs and companies hire talent. Meet our team and discover our values.",
  keywords: ["about", "about us", "company", "mission", "values", "team", "hiring"],
  openGraph: {
    title: "About Us | Empllo",
    description: "Learn about Empllo's mission to transform hiring.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}