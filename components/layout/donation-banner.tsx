import Link from "next/link";
import { HeartHandshake } from "lucide-react";

import { Button } from "@/components/ui/button";

export function DonationBanner() {
  return (
    <section className="pb-16 pt-6">
      <div className="container-shell">
        <div className="overflow-hidden rounded-[2rem] bg-brand-primary px-8 py-10 text-white shadow-soft">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-4">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-semibold">
                <HeartHandshake size={16} />
                Every contribution widens access
              </div>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                Help us reach more children, families, and villages.
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
                Your support helps fund inclusive learning materials, community
                workshops, caregiver support sessions, and youth-led advocacy.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <Link href="/get-involved#donate">Donate now</Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <Link href="/get-involved">Partner with us</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
