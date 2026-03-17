import { FadeIn } from "@/components/motion/fade-in";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionWrapper } from "@/components/section-wrapper";
import { approachPillars, coreValues } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Learn about Lukhanyo Iwethu, an NGO advancing inclusive education, disability support, and mental health awareness for rural children and youth."
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A local mission shaped by dignity, inclusion, and community trust"
        description="Lukhanyo Iwethu exists to help children and youth in rural South African communities access learning, support, and advocacy that reflect their humanity. We believe every child deserves to be seen, every caregiver deserves support, and every village deserves pathways to hope."
        imageSrc="/images/about-community.svg"
        imageAlt="Illustrated South African community members and facilitators in conversation beneath a large tree"
        imageBadge="Eastern Cape roots"
        imageCaption="Community trust grows through listening circles, family engagement, and village-based support spaces that feel familiar and respectful."
        actions={[
          { label: "Explore programs", href: "/programs" },
          { label: "Get involved", href: "/get-involved", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <FadeIn className="card-surface p-8">
            <SectionHeading
              eyebrow="Our story"
              title="Why Lukhanyo Iwethu was formed"
              description="Across many rural communities, disabled children and young people living with mental health challenges are still too often met with silence, misunderstanding, or exclusion."
            />
            <p className="mt-6 text-base leading-8 text-brand-muted">
              Lukhanyo Iwethu was built in response to that reality. We saw the
              cost of inaccessible learning, stigma around mental wellbeing, and
              limited local support systems. Our response is community-rooted:
              listen first, work in partnership, and build practical spaces
              where children, families, educators, and local leaders can move
              forward together.
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className="grid gap-6">
            <div className="card-surface p-8">
              <h2 className="font-heading text-2xl font-extrabold text-brand-slate">
                Mission
              </h2>
              <p className="mt-4 text-base leading-8 text-brand-muted">
                To support disabled children, empower youth, and address mental
                health stigma in rural villages through inclusive education,
                advocacy, and community-based learning.
              </p>
            </div>
            <div className="card-surface p-8">
              <h2 className="font-heading text-2xl font-extrabold text-brand-slate">
                Vision
              </h2>
              <p className="mt-4 text-base leading-8 text-brand-muted">
                A future where every child and young person in rural communities
                can access support, education, and belonging without stigma or
                exclusion.
              </p>
            </div>
          </FadeIn>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-white/35">
        <SectionHeading
          eyebrow="Core values"
          title="How we choose to work"
          description="Our values shape not only what we do, but how we show up in relationships, facilitation, and advocacy."
          align="center"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, index) => (
            <FadeIn
              key={value}
              delay={index * 0.05}
              className="card-surface flex min-h-36 items-end p-6"
            >
              <h3 className="font-heading text-2xl font-extrabold text-brand-slate">
                {value}
              </h3>
            </FadeIn>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <SectionHeading
          eyebrow="Our approach"
          title="Three pillars that guide our community work"
          description="Our model combines inclusion, mental health awareness, and collaborative action so support is practical rather than symbolic."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {approachPillars.map((pillar, index) => (
            <FadeIn key={pillar.title} delay={index * 0.06}>
              <article className="card-surface h-full p-7">
                <h3 className="font-heading text-2xl font-extrabold text-brand-slate">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-brand-muted sm:text-base">
                  {pillar.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="pt-4">
        <FadeIn>
          <div className="grid gap-8 rounded-[2rem] bg-brand-primary px-8 py-10 text-white lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <span className="inline-flex w-fit rounded-full bg-white/12 px-4 py-2 text-sm font-semibold">
                Why this matters
              </span>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                Rural communities deserve support that is both inclusive and
                sustained.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-white/85">
              <p>
                Disability support and mental health advocacy are especially
                urgent in underserved rural areas where transport, services,
                information, and adaptive resources may be limited.
              </p>
              <p>
                When children are excluded from learning and young people are
                taught to hide emotional struggle, the effects ripple through
                families and whole communities. Inclusive support changes that
                trajectory by building confidence, connection, and possibility.
              </p>
            </div>
          </div>
        </FadeIn>
      </SectionWrapper>
    </>
  );
}
