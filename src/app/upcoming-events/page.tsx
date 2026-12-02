import type { Metadata } from "next";
import Link from "next/link";
import { EventsHeader } from "@/components/events/EventsHeader";

export const metadata: Metadata = {
  title: "Future Events",
  alternates: { canonical: "/upcoming-events" },
  description: "Upcoming Crimean Tatar Heritage Canada community events. New gatherings will be announced soon.",
};

export default function UpcomingEventsPage() {
  return (
    <>
      <EventsHeader />
      <section className="bg-ivory py-12 md:py-20" aria-labelledby="no-events-title">
        <div className="container-wide">
          <div className="rounded-3xl border border-line bg-white/50 p-8 text-center shadow-soft sm:p-12 md:p-16">
            <h2 id="no-events-title" className="font-display text-3xl leading-tight text-navy md:text-4xl">New events coming soon</h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-navy-600">
              We are preparing our next gatherings. Please check back soon for upcoming events.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            <p className="text-navy-600">Looking back on our community gatherings?</p>
            <Link href="/past-events" className="inline-flex min-h-[48px] items-center font-semibold text-navy underline decoration-gold underline-offset-8">Explore Past Events →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
