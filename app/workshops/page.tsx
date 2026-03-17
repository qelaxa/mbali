import { CalendarClock, SearchCheck, Users } from "lucide-react";

import { EventsExplorer } from "@/components/events-explorer";
import { FadeIn } from "@/components/motion/fade-in";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionWrapper } from "@/components/section-wrapper";
import { events } from "@/data/events";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Workshops",
  description:
    "Browse Lukhanyo Iwethu's workshop and event offerings in mental health, inclusive education, disability support, and youth advocacy."
});

export default function WorkshopsPage() {
  return (
    <>
      <PageHero
        eyebrow="Workshops and events"
        title="Practical sessions that bring learning, care, and advocacy closer to home"
        description="Our workshops are designed to be welcoming, community-based, and useful in real village contexts. Browse sample sessions, filter by category or location, and register interest for future participation."
        imageSrc="/images/workshops-dialogue.svg"
        imageAlt="Illustrated rural South African workshop with participants gathered for dialogue and learning"
        imageBadge="Village workshops"
        imageCaption="Workshops are imagined as mobile, people-centered spaces that can move between schools, community halls, and outdoor meeting points."
        actions={[
          { label: "Register interest", href: "/contact" },
          { label: "Partner on a workshop", href: "/get-involved#partner", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-6 md:grid-cols-3">
          <FadeIn className="card-surface p-6">
            <CalendarClock className="text-brand-primary" size={28} />
            <h2 className="mt-4 font-heading text-2xl font-extrabold text-brand-slate">
              Consistent touchpoints
            </h2>
            <p className="mt-3 text-sm leading-7 text-brand-muted">
              Workshops are structured as repeatable touchpoints that keep
              awareness and support active in the community.
            </p>
          </FadeIn>
          <FadeIn delay={0.06} className="card-surface p-6">
            <Users className="text-brand-primary" size={28} />
            <h2 className="mt-4 font-heading text-2xl font-extrabold text-brand-slate">
              Multi-stakeholder spaces
            </h2>
            <p className="mt-3 text-sm leading-7 text-brand-muted">
              Youth, parents, teachers, facilitators, and local leaders are
              invited to learn and problem-solve together.
            </p>
          </FadeIn>
          <FadeIn delay={0.12} className="card-surface p-6">
            <SearchCheck className="text-brand-primary" size={28} />
            <h2 className="mt-4 font-heading text-2xl font-extrabold text-brand-slate">
              Easy to navigate
            </h2>
            <p className="mt-3 text-sm leading-7 text-brand-muted">
              Filters and search make it easier for supporters and participants
              to find relevant sessions quickly.
            </p>
          </FadeIn>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-white/35">
        <SectionHeading
          eyebrow="Event listings"
          title="Explore upcoming workshop themes"
          description="These sample entries are ready to be replaced with live event data or connected to a CMS later."
        />
        <div className="mt-12">
          <EventsExplorer events={events} />
        </div>
      </SectionWrapper>
    </>
  );
}
