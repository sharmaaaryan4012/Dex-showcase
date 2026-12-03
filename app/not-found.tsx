import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on the Dex site. Head back to the Dex home page.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">404</p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em]">This page doesn&apos;t exist.</h1>
      <Link href="/" className="tap mt-6 text-sm underline underline-offset-2 text-muted-foreground hover:text-foreground">
        Go to the Dex home page
      </Link>
    </main>
  );
}
