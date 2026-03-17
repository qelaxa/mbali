"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navigationLinks } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-shell py-4">
        <div className="flex items-center justify-between rounded-full border border-white/70 bg-white/90 px-5 py-3 shadow-card backdrop-blur-md">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-primary text-lg font-extrabold text-white">
              LI
            </div>
            <div>
              <p className="font-heading text-lg font-extrabold text-brand-slate">
                Lukhanyo Iwethu
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-brand-muted">
                Inclusive futures
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navigationLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    active
                      ? "bg-brand-leaf text-brand-primary"
                      : "text-brand-slate hover:bg-brand-leaf/70 hover:text-brand-primary"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button asChild variant="accent">
              <Link href="/get-involved#donate">Donate</Link>
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-primary/15 text-brand-primary lg:hidden"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isOpen ? (
          <div className="mt-3 rounded-[2rem] border border-white/70 bg-white/95 p-4 shadow-card backdrop-blur-md lg:hidden">
            <nav className="flex flex-col gap-2">
              {navigationLinks.map((link) => {
                const active = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm font-semibold transition-colors",
                      active
                        ? "bg-brand-leaf text-brand-primary"
                        : "text-brand-slate hover:bg-brand-leaf/70"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Button asChild variant="accent" className="mt-2">
                <Link href="/get-involved#donate">Donate</Link>
              </Button>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
