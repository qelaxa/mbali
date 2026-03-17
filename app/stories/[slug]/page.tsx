import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { SectionWrapper } from "@/components/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { stories } from "@/data/stories";
import { buildMetadata } from "@/lib/metadata";
import { formatEventDate } from "@/lib/utils";

type StoryPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return stories.map((story) => ({
    slug: story.slug
  }));
}

export function generateMetadata({ params }: StoryPageProps) {
  const story = stories.find((item) => item.slug === params.slug);

  if (!story) {
    return buildMetadata({
      title: "Story not found",
      path: "/stories"
    });
  }

  return buildMetadata({
    title: story.title,
    description: story.excerpt,
    path: `/stories/${story.slug}`
  });
}

export default function StoryDetailPage({ params }: StoryPageProps) {
  const story = stories.find((item) => item.slug === params.slug);

  if (!story) {
    notFound();
  }

  return (
    <SectionWrapper className="pt-32">
      <div className="mx-auto max-w-4xl">
        <Button asChild variant="ghost" className="mb-8 pl-0">
          <Link href="/stories">
            <ArrowLeft size={16} />
            Back to stories
          </Link>
        </Button>
        <article className="card-surface p-8 sm:p-10">
          <Badge>{story.category}</Badge>
          <h1 className="mt-5 text-balance font-heading text-4xl font-extrabold tracking-tight text-brand-slate sm:text-5xl">
            {story.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium text-brand-muted">
            <span>{formatEventDate(story.date)}</span>
            <span>{story.readTime}</span>
            <span>{story.author}</span>
          </div>
          <p className="mt-8 text-lg leading-8 text-brand-muted">
            {story.excerpt}
          </p>
          <div className="mt-10 space-y-6 text-base leading-8 text-brand-slate">
            {story.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </SectionWrapper>
  );
}
