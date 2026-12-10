import { CTAButtons } from "../shared/CTAButtons";

export function CtaBanner() {
  return (
    <>
      <div aria-hidden="true" className="road-divider" />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-accent via-accent-light to-brand px-6 py-12 text-center shadow-lg sm:px-12 sm:py-14">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Need a car right now? We&apos;re just one call away.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/90">
            Day or night, local or outstation — tell us where you need to go
            and we&apos;ll have a clean car at your door.
          </p>
          <CTAButtons className="mt-8 justify-center" />
        </div>
      </section>
    </>
  );
}
