import Link from "next/link";
import { HandHeart, HeartHandshake, School, Stethoscope, Users2 } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionWrapper } from "@/components/section-wrapper";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Button } from "@/components/ui/button";
import { faqItems } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Get Involved",
  description:
    "Volunteer, partner, donate, or subscribe to support Lukhanyo Iwethu's work in inclusive education, rural youth empowerment, and mental health awareness."
});

const volunteerWays = [
  "Mentor youth and support confidence-building sessions",
  "Help facilitate workshops and community events",
  "Contribute professional skills in education, health, media, or operations",
  "Support advocacy campaigns and storytelling projects"
];

const partnerGroups = [
  { label: "NGOs", icon: HeartHandshake },
  { label: "Schools", icon: School },
  { label: "Local leaders", icon: Users2 },
  { label: "Health professionals", icon: Stethoscope },
  { label: "Educators", icon: HandHeart }
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Join the people helping children and youth feel supported, included, and hopeful"
        description="There are many ways to stand with Lukhanyo Iwethu. You can volunteer your time, partner through your organization, donate practical resources, or stay informed through our newsletter."
        imageSrc="/images/get-involved.svg"
        imageAlt="Illustrated volunteers and community partners supporting rural South African children and youth"
        imageBadge="Stand with us"
        imageCaption="The strongest support comes from people who show up consistently, share skills, and build trust with communities over time."
        actions={[
          { label: "Volunteer", href: "#volunteer" },
          { label: "Donate", href: "#donate", variant: "accent" }
        ]}
      />

      <SectionWrapper id="volunteer">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <FadeIn className="card-surface p-8">
            <SectionHeading
              eyebrow="Volunteer"
              title="Offer your time and skills where they can matter most"
              description="Volunteers help create welcoming spaces for children, youth, families, and local partners."
            />
            <ul className="mt-6 space-y-4 text-sm leading-7 text-brand-muted sm:text-base">
              {volunteerWays.map((item) => (
                <li key={item} className="rounded-2xl bg-brand-leaf/60 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.08} className="card-surface p-8">
            <h2 className="font-heading text-2xl font-extrabold text-brand-slate">
              Volunteer with intention
            </h2>
            <p className="mt-4 text-base leading-8 text-brand-muted">
              We value volunteers who are compassionate, collaborative, and
              respectful of community knowledge. Whether you are supporting a
              single workshop or joining a longer initiative, we want your
              contribution to feel useful and grounded.
            </p>
            <Button asChild className="mt-8">
              <Link href="/contact">Ask about volunteering</Link>
            </Button>
          </FadeIn>
        </div>
      </SectionWrapper>

      <SectionWrapper id="partner" className="bg-white/35">
        <SectionHeading
          eyebrow="Partner with us"
          title="Bring your institution, network, or expertise into the work"
          description="We welcome collaborations that expand community reach, deepen learning, or strengthen support for disabled children and young people."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {partnerGroups.map(({ label, icon: Icon }, index) => (
            <FadeIn key={label} delay={index * 0.05}>
              <article className="card-surface flex h-full flex-col items-start p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-leaf text-brand-primary">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-heading text-xl font-extrabold text-brand-slate">
                  {label}
                </h3>
              </article>
            </FadeIn>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="donate">
        <div className="grid gap-8 rounded-[2rem] bg-brand-primary px-8 py-10 text-white lg:grid-cols-[1fr_0.95fr]">
          <div className="space-y-5">
            <SectionHeading
              eyebrow="Donate"
              title="Your support funds access, care, and possibility"
              description="Donations help us provide education resources, sustain workshops, support disability inclusion tools, and strengthen mental health awareness programs."
              className="[&_h2]:text-white [&_p]:text-white/85 [&_span]:bg-white/12 [&_span]:text-white"
            />
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <a href="mailto:Mbalithio@gmail.com?subject=Donation%20support">
                  Donate by enquiry
                </a>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="border-white/25 bg-white/10 text-white hover:bg-white/20"
              >
                <Link href="/contact">Request partnership details</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-white/10 p-8">
            <h2 className="font-heading text-2xl font-extrabold">
              Placeholder donation integration
            </h2>
            <p className="mt-4 text-base leading-8 text-white/85">
              This section is prepared for a future payment provider such as
              Paystack, PayPal, Flutterwave, or a custom donor portal. For now,
              supporters can reach out directly to the team to arrange giving.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <FadeIn className="card-surface p-8">
            <SectionHeading
              eyebrow="Newsletter"
              title="Stay close to the work"
              description="Subscribe for updates on workshops, stories, and ways to support the mission."
            />
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="card-surface p-8">
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions"
              description="A few quick answers for volunteers, partners, and supporters."
            />
            <div className="mt-6 space-y-4">
              {faqItems.map((item) => (
                <details
                  key={item.question}
                  className="rounded-2xl border border-brand-primary/10 bg-brand-leaf/50 px-5 py-4"
                >
                  <summary className="cursor-pointer list-none font-semibold text-brand-slate">
                    {item.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-brand-muted">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </FadeIn>
        </div>
      </SectionWrapper>
    </>
  );
}
