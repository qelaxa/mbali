import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  HeartPulse,
  Megaphone,
  Sparkles
} from "lucide-react";

import { Button } from "@/components/ui/button";

const iconMap = {
  heartPulse: HeartPulse,
  bookOpenCheck: BookOpenCheck,
  megaphone: Megaphone,
  sparkles: Sparkles
};

type ProgramCardProps = {
  title: string;
  description: string;
  href: string;
  icon: keyof typeof iconMap;
};

export function ProgramCard({
  title,
  description,
  href,
  icon
}: ProgramCardProps) {
  const Icon = iconMap[icon];

  return (
    <article className="card-surface flex h-full flex-col p-7">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-leaf text-brand-primary">
        <Icon size={26} />
      </div>
      <h3 className="mt-6 font-heading text-2xl font-extrabold text-brand-slate">
        {title}
      </h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-brand-muted sm:text-base">
        {description}
      </p>
      <Button asChild variant="link" className="mt-6 justify-start">
        <Link href={href}>
          Learn more
          <ArrowRight size={16} />
        </Link>
      </Button>
    </article>
  );
}
