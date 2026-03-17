import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Sparkles } from "lucide-react";

import { AnimatedCounter } from "@/components/animated-counter";
import { BlogCard } from "@/components/blog-card";
import { EventCard } from "@/components/event-card";
import { ImageMosaic } from "@/components/image-mosaic";
import { FadeIn } from "@/components/motion/fade-in";
import { ProgramCard } from "@/components/program-card";
import { SectionHeading } from "@/components/section-heading";
import { SectionWrapper } from "@/components/section-wrapper";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { Button } from "@/components/ui/button";
import { events } from "@/data/events";
import { impactStats, programHighlights, testimonials } from "@/data/site";
import { stories } from "@/data/stories";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Empowering Youth, Illuminating Futures",
  description:
    "Lukhanyo Iwethu equips children and youth in rural South African communities with inclusive education support, mental health awareness, and community workshops that strengthen hope and belonging."
});

export default function HomePage() {
  const featuredEvents = events.slice(0, 3);
  const featuredStories = stories.slice(0, 3);
  const communityGallery = [
    {
      src: "/images/about-community.svg",
      alt: "Illustrated South African community members gathering in a circle for conversation and support",
      title: "Village conversations",
      caption:
        "Listening sessions and support circles are shaped by local rhythms, trusted facilitators, and familiar community spaces."
    },
    {
      src: "/images/workshops-dialogue.svg",
      alt: "Illustrated workshop scene with rural South African participants sharing ideas together",
      title: "Workshops that travel",
      caption:
        "From school halls to open-air meeting points, our workshops are designed to feel accessible and welcoming."
    },
    {
      src: "/images/get-involved.svg",
      alt: "Illustrated volunteers and community partners supporting children and youth in South Africa",
      title: "Hands-on support",
      caption:
        "Volunteers, caregivers, and partners help turn community care into practical learning, advocacy, and follow-up."
    }
  ] as const;

  return (
    <>
      <section className="overflow-hidden pt-28">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <FadeIn className="space-y-8">
              <div className="space-y-5">
                <span className="eyebrow">Community-rooted NGO</span>
                <h1 className="max-w-3xl text-balance font-heading text-5xl font-extrabold tracking-tight text-brand-slate sm:text-6xl lg:text-7xl">
                  Empowering Youth, Illuminating Futures
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-brand-muted sm:text-xl">
                  Lukhanyo Iwethu works alongside rural South African
                  communities, especially in the Eastern Cape, to expand
                  inclusive education for disabled children, strengthen mental
                  health awareness, and create workshops where young people
                  can learn, lead, and belong.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button asChild variant="primary" size="lg">
                  <Link href="/workshops">
                    Join Our Workshops
                    <ArrowRight size={18} />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/get-involved#donate">Support Our Mission</Link>
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <div className="card-surface p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-primary">
                    Inclusive education
                  </p>
                  <p className="mt-2 text-sm leading-7 text-brand-muted">
                    Safe, supportive pathways for disabled children to learn
                    with dignity and belonging.
                  </p>
                </div>
                <div className="card-surface p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-primary">
                    Mental health advocacy
                  </p>
                  <p className="mt-2 text-sm leading-7 text-brand-muted">
                    Dialogue, awareness, and community care that reduce stigma
                    and encourage early support.
                  </p>
                </div>
                <div className="card-surface p-5 sm:col-span-2 xl:col-span-1">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-primary">
                    Story-driven action
                  </p>
                  <p className="mt-2 text-sm leading-7 text-brand-muted">
                    Youth-led storytelling and workshops that turn lived
                    experience into advocacy.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-card backdrop-blur-sm">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(46,125,50,0.18),transparent_30%)]" />
                <div className="photo-frame min-h-[380px]">
                  <div className="absolute left-5 top-5 z-10 rounded-full bg-white/92 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary shadow-soft">
                    Rural South Africa
                  </div>
                  <Image
                    src="/images/hero-education.svg"
                    alt="Illustrated children and facilitators learning together in a rural South African community space"
                    fill
                    sizes="(min-width: 1024px) 36vw, 100vw"
                    priority
                    className="object-cover"
                  />
                  <div className="photo-caption">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                      Eastern Cape inspired
                    </p>
                    <p className="mt-2 leading-6 text-brand-muted">
                      Warm village landscapes, school courtyards, and community
                      learning spaces shape the visual language of the site.
                    </p>
                  </div>
                </div>
                <div className="relative mt-4 grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
                  <div className="photo-frame min-h-[220px]">
                    <Image
                      src="/images/stories-voices.svg"
                      alt="Illustrated South African youth sharing stories and advocacy messages"
                      fill
                      sizes="(min-width: 640px) 18vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-4 bottom-4 z-10 rounded-full bg-brand-primary/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                      Youth voices
                    </div>
                  </div>
                  <div className="rounded-[1.5rem] bg-white p-5">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-leaf text-brand-primary">
                      <HeartHandshake size={18} />
                    </div>
                    <p className="mt-3 font-heading text-xl font-extrabold text-brand-slate">
                      Rooted in local care
                    </p>
                    <p className="mt-2 text-sm leading-7 text-brand-muted">
                      We center lived experience, isiXhosa-speaking community
                      networks, and shared dignity in every workshop,
                      partnership, and support pathway.
                    </p>
                    <div className="mt-5 pattern-band h-2 rounded-full" />
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-sand px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
                      <Sparkles size={14} />
                      Built for lasting impact
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
          <FadeIn>
            <div className="card-surface p-8 lg:p-10">
              <div className="space-y-5">
                <span className="eyebrow">Mission in focus</span>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-brand-slate sm:text-4xl">
                  A compassionate response to inequality, exclusion, and stigma.
                </h2>
              </div>
              <p className="mt-6 text-base leading-8 text-brand-muted sm:text-lg">
                Lukhanyo Iwethu is a community-centered NGO serving rural South
                African villages through inclusive education, disability
                support, mental health awareness, and youth empowerment. We
                create spaces where children can thrive, families can find
                encouragement, and communities can turn care into action.
              </p>
              <div className="mt-8 rounded-[1.5rem] bg-brand-leaf/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                  Design direction
                </p>
                <p className="mt-2 text-sm leading-7 text-brand-muted">
                  The visual language now pulls from sunlit hills, earthy
                  textures, and patterned detailing inspired by South African
                  craft traditions without losing clarity or accessibility.
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <ImageMosaic items={communityGallery} />
          </FadeIn>
        </div>
      </SectionWrapper>

      <SectionWrapper className="pt-4">
        <FadeIn>
          <div className="rounded-[2rem] bg-white/85 p-8 shadow-card lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="South Africa rooted"
                  title="Designed to feel close to the communities it serves"
                  description="This site now leans into warmer tones, stronger imagery, and a more editorial nonprofit layout so the brand feels lived-in, local, and human."
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] bg-[#f7ead2] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                    Warm landscapes
                  </p>
                  <p className="mt-2 text-sm leading-7 text-brand-muted">
                    Earth, grassland, and sun-inspired colors bring depth and
                    place into the interface.
                  </p>
                </div>
                <div className="rounded-[1.5rem] bg-[#e9f3eb] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                    Story-first imagery
                  </p>
                  <p className="mt-2 text-sm leading-7 text-brand-muted">
                    Local scenes are integrated as part of the content instead
                    of being treated like decorative afterthoughts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </SectionWrapper>

      <SectionWrapper id="program-highlights" className="pt-4">
        <SectionHeading
          eyebrow="What we do"
          title="Programs that meet communities where they are"
          description="Our work combines advocacy, practical learning, and relationship-based support so children and youth are not left behind."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {programHighlights.map((program, index) => (
            <FadeIn key={program.title} delay={index * 0.06}>
              <ProgramCard {...program} />
            </FadeIn>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="upcoming-workshops" className="bg-white/35">
        <SectionHeading
          eyebrow="Upcoming workshops"
          title="Learning spaces designed for dialogue, confidence, and community action"
          description="Sample sessions below show how we bring mental health awareness, inclusive education, and storytelling into accessible village-centered workshops."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredEvents.map((event, index) => (
            <FadeIn key={event.id} delay={index * 0.06}>
              <EventCard event={event} />
            </FadeIn>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <SectionHeading
          eyebrow="Voices from the village"
          title="Stories that reflect trust, dignity, and visible change"
          description="Community members describe what it means when support is local, inclusive, and consistent."
        />
        <FadeIn className="mt-12">
          <TestimonialCarousel testimonials={testimonials} />
        </FadeIn>
      </SectionWrapper>

      <SectionWrapper className="bg-white/35">
        <SectionHeading
          eyebrow="Impact"
          title="Growing reach, deeper support"
          description="These sample figures are editable and ready to be replaced with live organizational metrics."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {impactStats.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <SectionHeading
          eyebrow="From the stories desk"
          title="Advocacy and insight from the field"
          description="These stories are written to keep supporters, families, and partners close to the realities shaping our work."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredStories.map((story, index) => (
            <FadeIn key={story.slug} delay={index * 0.06}>
              <BlogCard story={story} />
            </FadeIn>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="pt-4">
        <FadeIn>
          <div className="overflow-hidden rounded-[2rem] bg-brand-primary px-8 py-10 text-white shadow-soft sm:px-10 sm:py-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="space-y-4">
                <span className="inline-flex w-fit items-center rounded-full bg-white/12 px-4 py-2 text-sm font-semibold">
                  Final call to action
                </span>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Empower a child today.
                </h2>
                <p className="max-w-2xl text-base leading-8 text-white/85">
                  Support inclusive education, sponsor community workshops, or
                  partner with us to widen access for children and youth in
                  rural villages.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Button asChild variant="accent">
                  <Link href="/get-involved#donate">Donate</Link>
                </Button>
                <Button
                  asChild
                  variant="secondary"
                  className="border-white/25 bg-white/10 text-white hover:bg-white/20"
                >
                  <Link href="/get-involved#volunteer">Volunteer</Link>
                </Button>
                <Button
                  asChild
                  variant="secondary"
                  className="border-white/25 bg-white/10 text-white hover:bg-white/20"
                >
                  <Link href="/get-involved#partner">Partner With Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </SectionWrapper>
    </>
  );
}
