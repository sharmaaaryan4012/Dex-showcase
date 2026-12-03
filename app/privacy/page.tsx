import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Dex stores, what it sends to its server to read a note, and what it never keeps.",
  alternates: { canonical: "https://dex.saaryan.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="3 December 2026"
      intro="Dex is a personal relationship manager for iPhone, made by Aaryan Sharma. It is in pre-release. This page explains what the app and this website do with your information."
      sections={[
        {
          heading: "What stays on your iPhone",
          body: (
            <>
              <p>
                The people in Dex and everything you save about them are stored on your iPhone. Dex has no
                accounts and no database of user data on its servers. If you delete the app or use Erase All
                Data in Settings, that information is removed from your iPhone.
              </p>
              <p>
                Dex can read your Contacts, Calendar and Reminders, and use your microphone and approximate
                location, only after you allow each one. Contacts and calendar events are matched on the
                device. Follow-ups you choose to keep are added to a Dex list in your Reminders app.
              </p>
            </>
          ),
        },
        {
          heading: "What is sent to read a note",
          body: (
            <>
              <p>When you save a voice or typed note, the app sends the following to the Dex server:</p>
              <ul>
                <li>the recording or text of that note</li>
                <li>the names and Dex ids of your contacts, so the note can be matched to the right person</li>
                <li>what Dex already knows about that person, when you record from their page</li>
                <li>the date, and your city if you allowed location</li>
              </ul>
              <p>
                The server passes this to Google&apos;s Gemini API to pick out names, details and follow-ups,
                returns the result to your iPhone, and deletes the recording. Dex does not store notes on its
                server. Google processes the request under its own terms.
              </p>
              <p>
                When Dex moves a profile to a newer format, it sends what it already knows about that person once,
                in the same way, and keeps the previous version on your iPhone so you can undo the change.
              </p>
              <p>
                When you search for a topic Dex doesn&apos;t recognize, only the words you typed are sent, never
                your contacts or notes.
              </p>
            </>
          ),
        },
        {
          heading: "Other people's information",
          body: (
            <p>
              Notes in Dex are about other people. Please record only what you would be comfortable having
              written down, and follow the laws where you live about recording conversations. Dex never contacts
              the people in your notes.
            </p>
          ),
        },
        {
          heading: "This website",
          body: (
            <p>
              dex.saaryan.com uses Vercel Analytics to count page views. It does not use advertising cookies.
              If you email to ask for early access, your email is used only to reply to you.
            </p>
          ),
        },
        {
          heading: "Selling and sharing",
          body: <p>Dex does not sell your information and does not share it for advertising.</p>,
        },
        {
          heading: "Children",
          body: <p>Dex is not intended for children under 13.</p>,
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              If this policy changes, the date at the top will change too. Questions:{" "}
              <a href="mailto:sharmaaaryan4012@gmail.com?subject=Dex%20privacy">sharmaaaryan4012@gmail.com</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
