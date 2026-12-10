import { Link } from "react-router";
import { site } from "../data/site";
import { makeMeta, PageHeader } from "./seo";

export const meta = makeMeta({
  title: "Terms of Service",
  description:
    "Terms of service for Kishore Car Travels, Khammam — booking, fares, driver bata, tolls and parking, and responsibilities when you hire a car with us.",
  path: "/terms",
});

export default function Terms() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        sub="Last updated: December 2026. These terms apply when you book a car with Kishore Car Travels, whether by phone, WhatsApp or the enquiry form on this website."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="space-y-8 text-base leading-relaxed text-muted">
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Booking and confirmation
            </h2>
            <p className="mt-3">
              A booking is confirmed once we agree the vehicle, pickup time
              and fare with you — usually on WhatsApp — and, where asked, a
              small advance is received. We share the booking confirmation
              on WhatsApp once the advance is received. The balance is paid
              at the end of the trip.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Fares and extra charges
            </h2>
            <p className="mt-3">
              The fare quoted to you covers the vehicle, fuel and driver for
              the agreed trip. Toll tax, state permit charges, parking fees
              and driver bata (the driver&apos;s daily allowance on
              multi-day trips) are extra and are paid at actuals. Night
              driving charges, where applicable, are confirmed at the time
              of booking. Outstation trips are billed per kilometre from
              Khammam and back, subject to a minimum distance per day,
              unless a fixed one-way fare was agreed.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Your responsibilities
            </h2>
            <p className="mt-3">
              Please be ready at the agreed pickup time, carry valid ID for
              outstation and airport trips, and let us know in advance about
              extra luggage, elderly passengers or children travelling with
              you. Please do not ask the driver to break traffic rules or
              drive beyond safe hours. Damage to the vehicle caused by a
              passenger, and fines for rule-breaking during the trip, are
              the passenger&apos;s responsibility.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Changes and delays
            </h2>
            <p className="mt-3">
              If your plans change, tell us as early as you can so we can
              adjust the pickup or the vehicle. Road, weather and traffic
              conditions can delay a trip; travel times shown on this
              website are approximate, and we are not liable for missed
              flights or events caused by delays outside our control. We
              will always do our best to get you there on time.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Cancellation
            </h2>
            <p className="mt-3">
              Cancellation terms are set out on our{" "}
              <Link to="/cancellation-policy" className="font-semibold text-accent">
                Cancellation Policy
              </Link>{" "}
              page. If you have a question about these terms, contact us at{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-accent">
                {site.email}
              </a>{" "}
              or call {site.primaryPhone}.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
