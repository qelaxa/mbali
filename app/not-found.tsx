import Link from "next/link";

import { SectionWrapper } from "@/components/section-wrapper";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <SectionWrapper className="pt-32">
      <div className="mx-auto max-w-3xl rounded-[2rem] bg-white/90 p-10 text-center shadow-card">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-6 font-heading text-4xl font-extrabold text-brand-slate">
          The page you are looking for is not here.
        </h1>
        <p className="mt-4 text-base leading-8 text-brand-muted">
          Try returning to the home page or browse programs and stories to find
          the information you need.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </SectionWrapper>
  );
}
