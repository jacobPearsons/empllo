import { Metadata } from "next";
import { getJobBySlug } from "@/lib/actions/jobs";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    return {
      title: "Job Not Found",
    };
  }

  return {
    title: `${job.title} at ${job.company.name}`,
    description: `${job.description.slice(0, 160)}... Requirements: ${job.requirements.join(", ")}. ${job.location.remote ? "Remote" : job.location.city} job.`,
    keywords: [job.title, job.company.name, job.category, ...job.tags],
    openGraph: {
      title: `${job.title} at ${job.company.name} | Empllo`,
      description: job.description.slice(0, 160),
      type: "article",
      publishedTime: job.postedAt.toISOString(),
      authors: [job.company.name],
      tags: job.tags,
    },
    twitter: {
      card: "summary",
      title: `${job.title} at ${job.company.name}`,
      description: job.description.slice(0, 160),
    },
  };
}