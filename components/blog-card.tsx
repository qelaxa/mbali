import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";

import type { Story } from "@/data/stories";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatEventDate } from "@/lib/utils";

type BlogCardProps = {
  story: Story;
};

export function BlogCard({ story }: BlogCardProps) {
  return (
    <article className="card-surface flex h-full flex-col p-6">
      <Badge>{story.category}</Badge>
      <h3 className="mt-5 text-balance font-heading text-2xl font-extrabold text-brand-slate">
        {story.title}
      </h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-brand-muted">
        {story.excerpt}
      </p>
      <div className="mt-6 flex items-center justify-between gap-3 text-sm text-brand-muted">
        <span>{formatEventDate(story.date)}</span>
        <span className="inline-flex items-center gap-2">
          <Clock3 size={16} className="text-brand-primary" />
          {story.readTime}
        </span>
      </div>
      <Button asChild variant="link" className="mt-6 justify-start">
        <Link href={`/stories/${story.slug}`}>
          Read more
          <ArrowRight size={16} />
        </Link>
      </Button>
    </article>
  );
}
