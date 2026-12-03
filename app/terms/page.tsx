import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using the Dex app and this website.",
  alternates: { canonical: "https://dex.saaryan.com/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="2 December 2026"
      intro="These terms cover the Dex app for iPhone and this website, both made by Aaryan Sharma. By using either, you agree to them."
      sections={[
        {
          heading: "Pre-release software",
          body: (
            <p>
              Dex is in development and offered free to people who ask for early access. Features may change or
              stop working, and access may end at any time.
            </p>
          ),
        },
        {
          heading: "Your notes",
          body: (
            <p>
              What you record in Dex belongs to you. You are responsible for what you record about other people
              and for following the laws where you live, including any rules on recording conversations. Do not
              use Dex to harass, track or harm anyone.
            </p>
          ),
        },
        {
          heading: "How Dex reads notes",
          body: (
            <p>
              Dex uses Google&apos;s Gemini API to read notes. Its results can be wrong. Dex shows you every detail
              before it is saved so you can check it. See the <a href="/privacy">Privacy Policy</a> for what is sent.
            </p>
          ),
        },
        {
          heading: "No warranty",
          body: (
            <p>
              Dex is provided as is, without warranties of any kind. To the extent the law allows, Aaryan Sharma is
              not liable for lost data, missed reminders or other damages from using Dex. Keep your own copies of
              anything important.
            </p>
          ),
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              These terms may change; the date at the top shows the latest version. Questions:{" "}
              <a href="mailto:sharmaaaryan4012@gmail.com?subject=Dex%20terms">sharmaaaryan4012@gmail.com</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
