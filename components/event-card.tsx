import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";

import type { EventItem } from "@/data/events";
import { formatEventDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type EventCardProps = {
  event: EventItem;
};

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="card-surface flex h-full flex-col p-6">
      <Badge>{event.category}</Badge>
      <h3 className="mt-5 font-heading text-2xl font-extrabold text-brand-slate">
        {event.title}
      </h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-brand-muted">
        {event.summary}
      </p>
      <div className="mt-6 space-y-3 text-sm text-brand-muted">
        <div className="flex items-center gap-3">
          <CalendarDays size={16} className="text-brand-primary" />
          <span>{formatEventDate(event.date)}</span>
        </div>
        <div className="flex items-center gap-3">
          <MapPin size={16} className="text-brand-primary" />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-3">
          <Users size={16} className="text-brand-primary" />
          <span>Capacity: {event.capacity} participants</span>
        </div>
      </div>
      <Button asChild className="mt-6 w-full">
        <Link href="/contact">
          Register interest
          <ArrowRight size={16} />
        </Link>
      </Button>
    </article>
  );
}
