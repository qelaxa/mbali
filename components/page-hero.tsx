import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

type Action = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "accent";
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageBadge?: string;
  imageCaption?: string;
  actions?: Action[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  imageBadge = "South Africa rooted",
  imageCaption = "Illustrated scenes inspired by rural South African classrooms, village gatherings, and youth-led advocacy.",
  actions = []
}: PageHeroProps) {
  return (
    <section className="overflow-hidden pt-28">
      <div className="container-shell">
        <div className="grid gap-10 rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-card backdrop-blur-sm lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-12">
          <div className="space-y-6">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="max-w-3xl text-balance font-heading text-4xl font-extrabold tracking-tight text-brand-slate sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-brand-muted">
              {description}
            </p>
            {actions.length > 0 ? (
              <div className="flex flex-wrap gap-4">
                {actions.map((action) => {
                  const isSpecialLink =
                    action.href.startsWith("#") ||
                    action.href.startsWith("mailto:") ||
                    action.href.startsWith("tel:") ||
                    action.href.startsWith("http");

                  return (
                    <Button
                      key={action.href + action.label}
                      asChild
                      variant={action.variant ?? "primary"}
                    >
                      {isSpecialLink ? (
                        <a href={action.href}>{action.label}</a>
                      ) : (
                        <Link href={action.href}>{action.label}</Link>
                      )}
                    </Button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="photo-frame min-h-[420px] lg:min-h-[520px]">
            <div className="pattern-band absolute inset-x-5 top-5 z-10 h-3 rounded-full opacity-90" />
            <div className="absolute right-5 top-10 z-10 rounded-full bg-brand-primary/92 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              {imageBadge}
            </div>
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="object-cover"
              priority={false}
            />
            <div className="photo-caption">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                Visual direction
              </p>
              <p className="mt-2 leading-6 text-brand-muted">{imageCaption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
