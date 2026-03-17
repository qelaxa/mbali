import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  HeartPulse,
  Megaphone,
  Sparkles
} from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionWrapper } from "@/components/section-wrapper";
import { Button } from "@/components/ui/button";
import { programs } from "@/data/programs";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Programs",
  description:
    "Explore Lukhanyo Iwethu's programs in mental health advocacy, inclusive education, community workshops, and social media advocacy."
});

const iconMap = {
  heartPulse: HeartPulse,
  bookOpenCheck: BookOpenCheck,
  sparkles: Sparkles,
  megaphone: Megaphone
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Community-led programs that strengthen inclusion, wellbeing, and youth voice"
        description="Our work goes beyond awareness. Each program is designed to create practical access, trusted relationships, and stronger local support systems around children and young people."
        imageSrc="/images/programs-learning.svg"
        imageAlt="Illustrated learning and support activities in a rural South African program setting"
        imageBadge="Practical access"
        imageCaption="Our programs combine education, care, and advocacy in formats that make sense for village life, school partnerships, and family support."
        actions={[
          { label: "View workshops", href: "/workshops" },
          { label: "Become a partner", href: "/get-involved#partner", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <SectionHeading
          eyebrow="Program overview"
          title="Four focus areas, one shared commitment"
          description="Every initiative is built to reduce exclusion, widen participation, and ensure that community care reaches children and youth in concrete ways."
        />
        <div className="mt-12 space-y-8">
          {programs.map((program, index) => {
            const Icon = iconMap[program.icon];

            return (
              <FadeIn key={program.id} delay={index * 0.05}>
                <article
                  id={program.id}
                  className="grid gap-8 rounded-[2rem] bg-white/90 p-8 shadow-card lg:grid-cols-[0.95fr_1.05fr] lg:p-10"
                >
                  <div className="rounded-[1.75rem] bg-brand-leaf p-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-primary shadow-sm">
                      <Icon size={28} />
                    </div>
                    <h2 className="mt-6 font-heading text-3xl font-extrabold text-brand-slate">
                      {program.title}
                    </h2>
                    <p className="mt-4 text-base leading-8 text-brand-muted">
                      {program.intro}
                    </p>
                  </div>

                  <div className="space-y-6">
                    <p className="text-base leading-8 text-brand-muted">
                      {program.description}
                    </p>
                    <div>
                      <h3 className="font-heading text-xl font-extrabold text-brand-slate">
                        Outcomes and benefits
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {program.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-3 text-sm leading-7 text-brand-muted sm:text-base"
                          >
                            <CheckCircle2
                              size={18}
                              className="mt-1 shrink-0 text-brand-primary"
                            />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button asChild>
                      <Link href={program.cta.href}>
                        {program.cta.label}
                        <ArrowRight size={16} />
                      </Link>
                    </Button>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </SectionWrapper>
    </>
  );
}
