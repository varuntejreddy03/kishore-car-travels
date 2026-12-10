import { cn } from "../../lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

/**
 * Reusable section heading: orange eyebrow, blue (or white on dark)
 * display title, and a short orange underline bar.
 */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
      )}
    >
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl",
          tone === "dark" ? "text-white" : "text-brand",
        )}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={cn(
          "mt-4 block h-1 w-16 rounded-full bg-accent",
          align === "center" && "mx-auto",
        )}
      />
      {sub ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            tone === "dark" ? "text-white/80" : "text-muted",
          )}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}
