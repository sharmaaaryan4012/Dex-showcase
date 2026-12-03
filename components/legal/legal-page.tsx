import Link from "next/link";

export type LegalSection = { heading: string; body: React.ReactNode };

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <main className="bg-background text-foreground">
      <article className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          Dex &middot; Updated {updated}
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">{title}</h1>
        <p className="mt-5 text-sm sm:text-base text-muted-foreground leading-relaxed">{intro}</p>
        <div className="mt-10 space-y-9">
          {sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-lg sm:text-xl font-semibold tracking-tight">{section.heading}</h2>
              <div className="space-y-3 text-sm sm:text-[15px] text-muted-foreground leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-foreground">
                {section.body}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-14 text-sm">
          <Link href="/" className="underline underline-offset-2 text-muted-foreground hover:text-foreground">
            Back to Dex
          </Link>
        </p>
      </article>
    </main>
  );
}
