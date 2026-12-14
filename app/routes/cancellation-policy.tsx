import { Link } from "react-router";
import { site } from "../data/site";
import { makeMeta, PageHeader } from "./seo";

export const meta = makeMeta({
  title: "Cancellation Policy",
  description:
    "Cancellation policy of Kishore Car Travels, Khammam — how to cancel a booking, how the advance is handled, and what to expect for same-day cancellations.",
  path: "/cancellation-policy",
});

export default function CancellationPolicy() {
  return (
    <main>
      <PageHeader
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Cancellation Policy", path: "/cancellation-policy" }]}
        eyebrow="Legal"
        title="Cancellation Policy"
        sub="Last updated: December 2026. Plans change — this page explains how to cancel a booking with Kishore Car Travels and how the advance is handled."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="space-y-8 text-base leading-relaxed text-muted">
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              How to cancel
            </h2>
            <p className="mt-3">
              To cancel a booking, call us or message us on WhatsApp at{" "}
              {site.primaryPhone}. Please mention your name, pickup date and
              destination so we can find your booking quickly. A
              cancellation is confirmed only once we reply to you.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Advance payment
            </h2>
            <p className="mt-3">
              A small advance confirms your booking, especially for airport
              drops, weddings and long outstation trips. The advance amount
              is adjustable — it is agreed with you at the time of booking
              and confirmed on WhatsApp. There is no fixed advance amount
              for every trip.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Cancellation terms
            </h2>
            <p className="mt-3">
              Cancellations made well in advance are refunded as per the
              terms confirmed with you at booking time. For same-day
              cancellations may be handled differently, because the car and
              driver were already reserved for you and may have turned down
              other work. The exact cancellation terms for your booking —
              including how much of the advance is refundable and by when —
              are confirmed on WhatsApp at the time of booking, and that
              confirmation is what applies to your trip. We do not apply a
              fixed refund percentage across all bookings.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              If we cancel
            </h2>
            <p className="mt-3">
              If we ever have to cancel a booking — for example, because of
              a vehicle breakdown — we will tell you as early as possible,
              offer an alternative vehicle where we can, and refund any
              advance you paid in full.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Questions
            </h2>
            <p className="mt-3">
              If anything about your booking is unclear, message us on
              WhatsApp before you travel. See also our{" "}
              <Link to="/terms" className="font-semibold text-accent">
                Terms of Service
              </Link>{" "}
              or call us at {site.primaryPhone}.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
