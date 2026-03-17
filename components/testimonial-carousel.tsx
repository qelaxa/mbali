"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { TestimonialCard } from "@/components/testimonial-card";
import { Button } from "@/components/ui/button";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  location: string;
};

type TestimonialCarouselProps = {
  testimonials: readonly Testimonial[];
};

export function TestimonialCarousel({
  testimonials
}: TestimonialCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeItem = testimonials[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((current) =>
      current === testimonials.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div
      className="space-y-6"
      role="region"
      aria-roledescription="carousel"
      aria-label="Community testimonials"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.name}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
              animate={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? {} : { opacity: 0, x: -18 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <TestimonialCard {...activeItem} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid gap-4">
          {testimonials.map((testimonial, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={testimonial.name}
                type="button"
                className={`rounded-[1.5rem] border p-5 text-left transition-colors ${
                  isActive
                    ? "border-brand-primary/30 bg-brand-leaf"
                    : "border-brand-primary/10 bg-white/80 hover:border-brand-primary/20 hover:bg-white"
                }`}
                aria-label={`Show testimonial from ${testimonial.name}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
              >
                <p className="font-heading text-lg font-extrabold text-brand-slate">
                  {testimonial.name}
                </p>
                <p className="mt-1 text-sm text-brand-muted">
                  {testimonial.role} | {testimonial.location}
                </p>
                <p className="mt-3 text-sm leading-7 text-brand-muted">
                  {`"${testimonial.quote}"`}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name + "-indicator"}
              type="button"
              className={`h-3 rounded-full transition-all ${
                index === activeIndex
                  ? "w-9 bg-brand-primary"
                  : "w-3 bg-brand-primary/25 hover:bg-brand-primary/45"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            aria-label="Previous testimonial"
            onClick={goToPrevious}
          >
            <ChevronLeft size={16} />
            Previous
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            aria-label="Next testimonial"
            onClick={goToNext}
          >
            Next
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
