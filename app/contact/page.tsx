import { Mail, MapPin, MessageCircleHeart } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { FadeIn } from "@/components/motion/fade-in";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SectionWrapper } from "@/components/section-wrapper";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Lukhanyo Iwethu to volunteer, partner, support workshops, or ask about inclusive education and mental health programs."
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We would love to hear from you"
        description="Whether you want to volunteer, partner, ask a question, or support a workshop, send us a message. We will respond with care and clarity."
        imageSrc="/images/contact-support.svg"
        imageAlt="Illustrated South African community support office setting with warm local details"
        imageBadge="Reach the team"
        imageCaption="Use the contact page to start a conversation around volunteering, events, partnerships, media requests, or donor support."
        actions={[
          { label: "Email us", href: "mailto:Mbalithio@gmail.com" },
          { label: "Explore get involved", href: "/get-involved", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <FadeIn className="card-surface p-7">
              <Mail className="text-brand-primary" size={24} />
              <h2 className="mt-4 font-heading text-2xl font-extrabold text-brand-slate">
                Email
              </h2>
              <a
                href="mailto:Mbalithio@gmail.com"
                className="mt-3 block text-base font-medium text-brand-primary"
              >
                Mbalithio@gmail.com
              </a>
            </FadeIn>
            <FadeIn delay={0.06} className="card-surface p-7">
              <MapPin className="text-brand-primary" size={24} />
              <h2 className="mt-4 font-heading text-2xl font-extrabold text-brand-slate">
                Service area
              </h2>
              <p className="mt-3 text-sm leading-7 text-brand-muted">
                Rural communities in the Eastern Cape, with room to grow
                partnerships across South Africa. Replace this block with a
                full office address or multi-location details when available.
              </p>
            </FadeIn>
            <FadeIn delay={0.12} className="card-surface p-7">
              <MessageCircleHeart className="text-brand-primary" size={24} />
              <h2 className="mt-4 font-heading text-2xl font-extrabold text-brand-slate">
                Social media
              </h2>
              <p className="mt-3 text-sm leading-7 text-brand-muted">
                Add Facebook, Instagram, X, TikTok, or LinkedIn profile links
                here when the organization is ready to publish them.
              </p>
            </FadeIn>
          </div>

          <div className="space-y-6">
            <SectionHeading
              eyebrow="Send a message"
              title="Tell us how you would like to connect"
              description="Use the form below for questions, collaboration ideas, media requests, or general support enquiries."
            />
            <ContactForm />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
