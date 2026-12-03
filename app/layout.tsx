import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Cursor } from "@/components/cursor";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Dex",
  alternateName: "Dex Personal Relationship Manager",
  applicationCategory: "ProductivityApplication",
  operatingSystem: "iOS",
  url: "https://dex.saaryan.com/",
  image: "https://dex.saaryan.com/dex-preview.png",
  featureList: [
    "Voice notes about the people you meet, turned into profile details",
    "Review and confirm every detail before it is saved",
    "Follow-up reminders timed from how you said them",
    "Pre-meeting briefings from your calendar",
    "Search by name, company, topic or group, such as big tech or big law, offline",
  ],
  description:
    "Dex is a personal relationship manager for iPhone. Record a short voice note after you meet someone, confirm what Dex heard, and see it again before your next meeting.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/PreOrder",
  },
  author: {
    "@type": "Person",
    name: "Aaryan Sharma",
    url: "https://www.saaryan.com",
    sameAs: [
      "https://github.com/sharmaaaryan4012",
      "https://www.linkedin.com/in/sharmaaaryan",
    ],
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dex.saaryan.com"),
  title: {
    default: "Dex | Personal Relationship Manager for iPhone",
    template: "%s | Dex",
  },
  description:
    "Dex is a personal relationship manager for iPhone. Record a short voice note after you meet someone, confirm what Dex heard, and see it again before your next meeting.",
  applicationName: "Dex",
  category: "productivity",
  keywords: [
    "personal relationship manager",
    "personal CRM",
    "networking app",
    "voice notes",
    "relationship notes",
    "follow-up reminders",
    "Dex",
    "iPhone app",
    "Aaryan Sharma",
  ],
  authors: [{ name: "Aaryan Sharma", url: "https://www.saaryan.com" }],
  creator: "Aaryan Sharma",
  publisher: "Aaryan Sharma",
  alternates: {
    canonical: "https://dex.saaryan.com/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dex.saaryan.com/",
    title: "Dex | Personal Relationship Manager for iPhone",
    description:
      "Dex is a personal relationship manager for iPhone. Record a short voice note after you meet someone, confirm what Dex heard, and see it again before your next meeting.",
    siteName: "Dex",
    images: [
      {
        url: "https://dex.saaryan.com/dex-preview.png",
        secureUrl: "https://dex.saaryan.com/dex-preview.png",
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "Dex app icon and name",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dex | Personal Relationship Manager for iPhone",
    description:
      "Dex is a personal relationship manager for iPhone. Record a short voice note after you meet someone, confirm what Dex heard, and see it again before your next meeting.",
    images: ["https://dex.saaryan.com/dex-preview.png"],
  },
  icons: {
    icon: [
      {
        url: "/images/dex-icon-light.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/dex-icon-dark.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/images/dex-icon-light.png",
  },
};

export const dynamic = "force-static";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="antialiased bg-background text-foreground font-sans overflow-x-hidden"
      >
        <script
          id="schema-software-application"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        <ThemeProvider>
          <Cursor />
          <Navbar />
          <div className="pt-16">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
