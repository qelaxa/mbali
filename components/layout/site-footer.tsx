import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail } from "lucide-react";

import { navigationLinks } from "@/data/site";

const socialLinks = [
  {
    label: "Email",
    href: "mailto:Mbalithio@gmail.com",
    icon: Mail
  },
  {
    label: "Facebook",
    href: "#",
    icon: Facebook
  },
  {
    label: "Instagram",
    href: "#",
    icon: Instagram
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: Linkedin
  }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-primary/10 bg-white/85">
      <div className="container-shell grid gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-primary font-heading text-lg font-extrabold text-white">
              LI
            </div>
            <div>
              <p className="font-heading text-lg font-extrabold text-brand-slate">
                Lukhanyo Iwethu
              </p>
              <p className="text-sm text-brand-muted">
                Empowering youth, illuminating futures.
              </p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-7 text-brand-muted">
            We work alongside rural communities to expand inclusive education,
            strengthen mental health awareness, and create opportunities for
            children and youth to thrive with dignity.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-extrabold text-brand-slate">
            Quick links
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-brand-muted transition-colors hover:text-brand-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-heading text-lg font-extrabold text-brand-slate">
            Connect
          </h2>
          <a
            href="mailto:Mbalithio@gmail.com"
            className="block text-sm font-medium text-brand-primary"
          >
            Mbalithio@gmail.com
          </a>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-primary/15 text-brand-primary transition-colors hover:bg-brand-leaf"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-brand-primary/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-sm text-brand-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Lukhanyo Iwethu. All rights reserved.</p>
          <p>Designed for community impact, accessibility, and trust.</p>
        </div>
      </div>
    </footer>
  );
}
