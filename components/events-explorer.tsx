"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import type { EventItem } from "@/data/events";
import { EventCard } from "@/components/event-card";
import { Input } from "@/components/ui/input";

type EventsExplorerProps = {
  events: EventItem[];
};

export function EventsExplorer({ events }: EventsExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");

  const categories = ["All", ...new Set(events.map((event) => event.category))];
  const locations = ["All", ...new Set(events.map((event) => event.location))];

  const filteredEvents = events.filter((event) => {
    const matchesQuery =
      query.trim().length === 0
        ? true
        : `${event.title} ${event.summary} ${event.location} ${event.category}`
            .toLowerCase()
            .includes(query.toLowerCase());

    const matchesCategory =
      category === "All" ? true : event.category === category;

    const matchesLocation =
      location === "All" ? true : event.location === location;

    return matchesQuery && matchesCategory && matchesLocation;
  });

  return (
    <div className="space-y-8">
      <div className="card-surface grid gap-4 p-6 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <div className="space-y-2">
          <label htmlFor="search-events" className="text-sm font-semibold text-brand-slate">
            Search workshops
          </label>
          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted"
            />
            <Input
              id="search-events"
              placeholder="Search by title, category, or location"
              className="pl-11"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="category-filter" className="text-sm font-semibold text-brand-slate">
            Filter by category
          </label>
          <select
            id="category-filter"
            className="h-12 w-full rounded-2xl border border-brand-primary/15 bg-white px-4 text-sm text-brand-slate"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="location-filter" className="text-sm font-semibold text-brand-slate">
            Filter by location
          </label>
          <select
            id="location-filter"
            className="h-12 w-full rounded-2xl border border-brand-primary/15 bg-white px-4 text-sm text-brand-slate"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          >
            {locations.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-sm font-medium text-brand-muted">
        Showing {filteredEvents.length} workshop
        {filteredEvents.length === 1 ? "" : "s"}.
      </p>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {filteredEvents.length === 0 ? (
        <div className="card-surface p-10 text-center">
          <h3 className="font-heading text-2xl font-extrabold text-brand-slate">
            No workshops match your filters
          </h3>
          <p className="mt-3 text-sm leading-7 text-brand-muted">
            Try a different category or location, or contact us to ask about
            future village sessions.
          </p>
        </div>
      ) : null}
    </div>
  );
}
