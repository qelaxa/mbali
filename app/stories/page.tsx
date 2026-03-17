import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BlogCard } from "@/components/blog-card";
import { FadeIn } from "@/components/motion/fade-in";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionWrapper } from "@/components/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { stories } from "@/data/stories";
import { buildMetadata } from "@/lib/metadata";
import { formatEventDate } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Stories",
  description:
    "Read stories and advocacy pieces from Lukhanyo Iwethu on mental health awareness, disability inclusion, education, and community impact."
});

export default function StoriesPage() {
  const featuredStory = stories.find((story) => story.featured) ?? stories[0];
  const otherStories = stories.filter((story) => story.slug !== featuredStory.slug);
  const categories = Array.from(new Set(stories.map((story) => story.category)));

  return (
    <>
      <PageHero
        eyebrow="Blog and stories"
        title="Stories, advocacy, and field insight that keep the mission close to people"
        description="We use stories to document community realities, celebrate resilience, and show why inclusive education and mental health awareness matter in daily life."
        imageSrc="/images/stories-voices.svg"
        imageAlt="Illustrated South African youth storytelling and advocacy scene"
        imageBadge="Youth voice"
        imageCaption="Storytelling is part of the work itself: young people document reality, challenge stigma, and help shape how communities are seen."
        actions={[
          { label: "Read featured story", href: `/stories/${featuredStory.slug}` },
          { label: "Contact the team", href: "/contact", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <SectionHeading
          eyebrow="Featured post"
          title="A story that captures the heart of the work"
          description="The featured article below highlights one of the most urgent conversations shaping our programs and partnerships."
        />
        <FadeIn className="mt-12">
          <article className="grid gap-8 rounded-[2rem] bg-white/90 p-8 shadow-card lg:grid-cols-[1fr_0.95fr]">
            <div className="space-y-5">
              <Badge>{featuredStory.category}</Badge>
              <h2 className="text-balance font-heading text-3xl font-extrabold text-brand-slate sm:text-4xl">
                {featuredStory.title}
              </h2>
              <p className="text-base leading-8 text-brand-muted">
                {featuredStory.excerpt}
              </p>
            </div>
            <div className="flex flex-col justify-between gap-6 rounded-[1.75rem] bg-brand-leaf p-8">
              <div className="space-y-4 text-brand-muted">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-primary">
                  {formatEventDate(featuredStory.date)} · {featuredStory.readTime}
                </p>
                <p className="text-base leading-8">
                  {featuredStory.content[0]}
                </p>
              </div>
              <Button asChild className="w-fit">
                <Link href={`/stories/${featuredStory.slug}`}>
                  Read more
                  <ArrowRight size={16} />
                </Link>
              </Button>
            </div>
          </article>
        </FadeIn>
      </SectionWrapper>

      <SectionWrapper className="bg-white/35">
        <SectionHeading
          eyebrow="Story categories"
          title="Topics we return to again and again"
          description="Our storytelling reflects the issues communities raise most often and the changes they want to see most clearly."
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <Badge key={category} className="bg-white">
              {category}
            </Badge>
          ))}
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {otherStories.map((story, index) => (
            <FadeIn key={story.slug} delay={index * 0.06}>
              <BlogCard story={story} />
            </FadeIn>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
