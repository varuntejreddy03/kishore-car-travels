import { Link } from "react-router";
import { site } from "../data/site";
import { makeMeta, PageHeader } from "./seo";

export const meta = makeMeta({
  title: "Privacy Policy",
  description:
    "Privacy policy of Kishore Car Travels, Khammam — how we use your name, phone number and trip details when you enquire or book a car with us.",
  path: "/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <main>
      <PageHeader
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }]}
        eyebrow="Legal"
        title="Privacy Policy"
        sub="Last updated: December 2026. This page explains what information we collect when you contact Kishore Car Travels, and how we use it."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="space-y-8 text-base leading-relaxed text-muted">
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Information we collect
            </h2>
            <p className="mt-3">
              When you call, message us on WhatsApp, or fill in the enquiry
              form on this website, we collect the details you share with us
              — typically your name, phone number, pickup and drop locations,
              travel date and time, and the vehicle you need. We do not
              collect payment card details on this website, and we do not
              ask for passwords or OTPs.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              How we use your information
            </h2>
            <p className="mt-3">
              We use your details only to arrange your trip: to confirm the
              car and trip, to share booking updates with you, and to
              contact you if a plan changes. We do not sell your details to
              anyone, and we do not use them to send marketing messages
              unless you have asked us to.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              WhatsApp and phone
            </h2>
            <p className="mt-3">
              Enquiries sent through WhatsApp are handled by WhatsApp and
              are subject to WhatsApp&apos;s own privacy policy. Phone calls
              are not recorded by us.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Data retention and your choices
            </h2>
            <p className="mt-3">
              We keep booking details only as long as needed to complete
              your trip and for our own records. You can ask us at any time
              to delete your contact details from our records by calling or
              messaging us, and we will do so unless we need to keep them
              for a legal or accounting reason.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-brand">
              Contact
            </h2>
            <p className="mt-3">
              For any question about this policy, contact us at{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-accent">
                {site.email}
              </a>{" "}
              or call {site.primaryPhone}. See also our{" "}
              <Link to="/terms" className="font-semibold text-accent">
                Terms of Service
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
