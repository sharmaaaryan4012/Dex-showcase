"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownIcon, ArrowUpRightIcon, CheckIcon, ListIcon, LockIcon, MicIcon, PhoneIcon, ShieldIcon } from "@/components/icons";
import { DeviceFrame } from "@/components/device-frame";
import { HeroVideo } from "@/components/hero-video";
import { MagneticLink } from "@/components/magnetic-link";
import { PageTransition } from "@/components/page-transition";
import { RevealText } from "@/components/reveal-text";

const HERO_STEPS = [
  {
    step: "01",
    name: "Speak",
    tag: "VOICE NOTE",
    desc: "Talk about the person right after you meet. No forms.",
    icon: MicIcon,
    offset: "ml-0",
  },
  {
    step: "02",
    name: "Review",
    tag: "YOU CONFIRM",
    desc: "Dex lists the people, details and follow-ups it heard.",
    icon: ListIcon,
    offset: "sm:ml-8 lg:ml-10",
  },
  {
    step: "03",
    name: "Save",
    tag: "ONE TAP",
    desc: "Save it. Follow-ups go to Reminders at a sensible time.",
    icon: CheckIcon,
    offset: "sm:ml-16 lg:ml-20",
  },
];

const CAPTURE_STAGES = [
  {
    step: "01",
    tag: "VOICE NOTE",
    title: "Start a note",
    description: "One tap opens a plain listening sheet.",
    lightSrc: "/idle-light.png",
    darkSrc: "/idle-dark.png",
    alt: "Dex voice note sheet before recording",
    staggerClass: "lg:mt-0",
  },
  {
    step: "02",
    tag: "RECORDING",
    title: "Talk about anyone",
    description:
      "Talk the way you would to a friend. Dex picks out names, companies, interests and things you promised to do.",
    lightSrc: "/recording-light.png",
    darkSrc: "/recording-dark.png",
    alt: "Dex voice note recording with a waveform",
    staggerClass: "lg:mt-14",
  },
  {
    step: "03",
    tag: "REVIEW",
    title: "Check it, then save",
    description:
      "Dex matches the note to someone you already know. You confirm each detail before anything is saved.",
    lightSrc: "/hitl-light.png",
    darkSrc: "/hitl-dark.png",
    alt: "Dex review sheet with two suggested reminders for Jane Doe",
    staggerClass: "lg:mt-28",
  },
];

const MEMORY_BUCKETS = [
  {
    code: "01",
    label: "NOW",
    horizon: "What they're focused on",
    detail: "The one thing going on for them right now, from your last conversation.",
    example: "Expecting a daughter, likely named Emma.",
  },
  {
    code: "02",
    label: "SPARKS",
    horizon: "Things to bring up",
    detail: "Interests and details that restart a conversation when it slows down.",
    example: "Watches: started a collection with a Tudor Black Bay.",
  },
  {
    code: "03",
    label: "PEOPLE",
    horizon: "The people in their life",
    detail: "Partners, kids and friends, each with what you know about them.",
    example: "Spouse: John. Loves blueberries.",
  },
  {
    code: "04",
    label: "GOOD TO KNOW",
    horizon: "How to work with them",
    detail: "Preferences, things to avoid, and how they like to be reached.",
    example: "Prefers texts over email.",
  },
]

const SEARCH_GROUPS = ["Big tech", "Big four", "Big law", "MBB", "VC", "M7", "Ivy League", "AI labs"];

const PRODUCT_MARQUEE = [
  "PERSONAL RELATIONSHIP MANAGER",
  "VOICE NOTES",
  "FOLLOW-UP REMINDERS",
  "PRE-MEETING BRIEFINGS",
  "SEARCH BY COMPANY OR GROUP",
  "WORKS OFFLINE",
  "NO ACCOUNT",
];

const SECURITY_PILLARS = [
  {
    index: "01",
    icon: LockIcon,
    eyebrow: "On your iPhone",
    heading: "Your notes stay on your phone.",
    body: "Contacts and notes are stored on your iPhone. To read a note, Dex sends the recording or text to its server, which returns the details and keeps nothing.",
    points: [
      "Search works offline, including groups like \"big tech\" or \"big law\"",
      "Notes recorded offline wait and process once you're back online",
      "No account or login",
    ],
  },
  {
    index: "02",
    icon: ShieldIcon,
    eyebrow: "You decide",
    heading: "You approve every detail.",
    body: "Dex shows you what it heard before anything is saved.",
    points: [
      "Notes are matched to people you already have",
      "Edit or remove any detail before saving",
      "Choose which follow-ups go to Reminders, and when",
    ],
  },
  {
    index: "03",
    icon: PhoneIcon,
    eyebrow: "Made for iPhone",
    heading: "Built natively for iPhone.",
    body: "Light and dark appearances, haptics, a Lock Screen widget and Spotlight search.",
    points: [
      "Comfortable to use with one hand",
      "Find people from iPhone Spotlight",
      "Follow-ups appear in your Reminders app",
    ],
  },
];

export function DexLanding() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <PageTransition>
      <main className="bg-background text-foreground selection:bg-foreground selection:text-background">
        <h1 className="sr-only">
          Dex: a personal relationship manager for iPhone
        </h1>

        {/* --- SECTION 1: HERO MOTION (Sits Flush on Desktop & Mobile) --- */}
        <section
          id="overview"
          className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-center scroll-mt-16 overflow-hidden py-6 sm:py-10 lg:py-12"
        >
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
            {/* Top Product Eyebrow Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6 lg:mb-8">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-surface px-3.5 py-1.5 border border-border">
                <div className="relative h-4 w-4 overflow-hidden rounded-md">
                  <Image
                    src="/dex-logo.png"
                    alt="Dex App Icon"
                    width={16}
                    height={16}
                    loading="eager"
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-foreground font-medium">
                  Dex for iPhone
                </span>
              </div>

              <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
                <span>Personal relationship manager</span>
              </div>
            </div>

            {/* Asymmetric Hero Grid: Sits Flush Across Top */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Typography, Pitch, Staggered Steps, CTAs */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <div className="space-y-2">
                  <p className="font-display text-[2.5rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] leading-[0.96] tracking-[-0.025em] font-semibold text-foreground">
                    <RevealText>Remember everyone.</RevealText>
                    <span className="block text-muted-foreground mt-1">
                      <RevealText delay={0.14}>Say it once.</RevealText>
                    </span>
                  </p>
                </div>

                <p className="max-w-xl text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed tracking-[-0.01em] font-normal">
                  Talk for thirty seconds after you meet someone. Dex keeps who they are, what you
                  talked about and what you promised, and shows it to you before you see them
                  again.
                </p>

                {/* Staggered 3 Steps Presentation (Interactive & Cascading) */}
                <div className="space-y-2.5 pt-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                    Workflow &middot; <span className="when-mouse">Click</span><span className="when-touch">Tap</span> to inspect
                  </p>

                  <div className="space-y-2">
                    {HERO_STEPS.map((step, idx) => {
                      const isActive = activeStep === idx;
                      const StepIcon = step.icon;
                      return (
                        <div
                          key={step.step}
                          onClick={() => setActiveStep(idx)}
                          className={`${step.offset} transition-all duration-300 max-w-md`}
                        >
                          <button
                            type="button"
                            data-cursor-hover
                            className={`w-full text-left flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl border transition-all ${
                              isActive
                                ? "bg-surface text-foreground border-foreground shadow-xs ring-1 ring-foreground/20"
                                : "bg-surface/40 text-muted-foreground border-border hover:text-foreground hover:bg-surface"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                              <span
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-semibold transition-colors ${
                                  isActive
                                    ? "bg-foreground text-background"
                                    : "bg-surface-subtle text-muted-foreground"
                                }`}
                              >
                                {step.step}
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-display text-sm font-semibold tracking-tight text-foreground">
                                    {step.name}
                                  </span>
                                  <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                                    &middot; {step.tag}
                                  </span>
                                </div>
                                <p className="text-xs text-muted-foreground truncate">
                                  {step.desc}
                                </p>
                              </div>
                            </div>

                            <StepIcon
                              size={15}
                              className={`shrink-0 transition-transform ${
                                isActive ? "text-foreground scale-110" : "text-muted-foreground"
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                  <MagneticLink strength={0.22}>
                    <a
                      href="#capture"
                      data-cursor-hover
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-semibold text-background transition-opacity hover:opacity-90"
                    >
                      See how it works <ArrowDownIcon size={14} />
                    </a>
                  </MagneticLink>

                  <a
                    href="#memory"
                    data-cursor-hover
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-xs sm:text-sm font-mono uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground transition-colors"
                  >
                    What Dex remembers &rarr;
                  </a>
                </div>
              </div>

              {/* Right Column: Hero Video Frame (100% Real iOS App, Sits Flush) */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
                <HeroVideo
                  activeStep={activeStep}
                  onStepChange={setActiveStep}
                />
              </div>
            </div>
          </div>
        </section>

        {/* --- MONOCHROME PRODUCT MARQUEE --- */}
        <div className="overflow-hidden bg-surface/40 border-y border-border py-3.5">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...PRODUCT_MARQUEE, ...PRODUCT_MARQUEE].map((item, i) => (
              <span
                key={i}
                className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-muted-foreground px-6 sm:px-8 inline-flex items-center gap-6 sm:gap-8"
              >
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-foreground/30" aria-hidden />
              </span>
            ))}
          </div>
        </div>

        {/* --- SECTION 2: VOICE CAPTURE & REVIEW WORKFLOW (Phone-Friendly) --- */}
        <section id="capture" className="scroll-mt-16 py-16 sm:py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12 sm:mb-16 md:mb-24 space-y-4">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                01 / VOICE NOTES
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] leading-[0.98] tracking-[-0.025em] font-semibold text-foreground">
                A voice note, not a form.
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl font-normal">
                Record a note the moment a conversation ends. Dex sorts what you said into the
                person&apos;s profile and waits for you to confirm it.
              </p>
            </div>

            {/* Cascading Trio of Device Mockups (Responsive & Phone-Friendly) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-14 lg:gap-10 items-start">
              {CAPTURE_STAGES.map((stage) => (
                <article
                  key={stage.step}
                  className={`flex flex-col items-center md:items-start ${stage.staggerClass}`}
                >
                  <div className="w-full max-w-[240px] sm:max-w-[270px] md:max-w-[290px]">
                    <DeviceFrame
                      lightSrc={stage.lightSrc}
                      darkSrc={stage.darkSrc}
                      alt={stage.alt}
                    />
                  </div>

                  <div className="mt-8 w-full max-w-[270px] md:max-w-none space-y-2.5 pt-2">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      <span>{stage.tag}</span>
                      <span>{stage.step}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* --- SECTION 3: RELATIONSHIP MEMORY & PRE-MEETING BRIEFING (Phone-Friendly) --- */}
        <section id="memory" className="bg-surface/30 scroll-mt-16 py-16 sm:py-24 md:py-32 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Briefing Card Device */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[300px]">
                  <DeviceFrame
                    lightSrc="/briefing-light.png"
                    darkSrc="/briefing-dark.png"
                    alt="Dex profile for Jane Doe with Now, Sparks and People sections"
                  />
                </div>
              </div>

              {/* Right Editorial Hierarchy & Temporal Memory Buckets */}
              <div className="lg:col-span-7 space-y-8 sm:space-y-10">
                <div className="space-y-4">
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                    02 / WHAT DEX REMEMBERS
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] leading-[1.0] tracking-[-0.022em] font-semibold text-foreground">
                    Everything you know about someone, before you walk in.
                  </h2>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                    Every person gets the same sections, filled the same way, in short sentences or
                    full ones, as you prefer. Before a calendar event with someone in Dex, you get a
                    notification with the highlights.
                  </p>
                </div>

                <div className="divide-y divide-border border-y border-border">
                  {MEMORY_BUCKETS.map((bucket) => (
                    <div
                      key={bucket.code}
                      className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start"
                    >
                      <div className="sm:col-span-4 space-y-1">
                        <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-foreground font-semibold">
                          <span className="text-muted-foreground">{bucket.code}</span>{" "}
                          <span>{bucket.label}</span>
                        </h3>
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                          {bucket.horizon}
                        </p>
                      </div>

                      <div className="sm:col-span-8 space-y-1.5">
                        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-normal">
                          {bucket.detail}
                        </p>
                        <p className="font-mono text-[10px] text-muted-foreground">
                          {bucket.example}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION: SEARCH BY GROUP --- */}
        <section id="search" className="scroll-mt-16 py-16 sm:py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  03 / SEARCH
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] leading-[1.0] tracking-[-0.022em] font-semibold text-foreground">
                  Ask who you know, years later.
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                  Search understands groups of companies and schools, so one word finds everyone at
                  them. It runs on your iPhone, works offline, and never sends your contacts anywhere.
                </p>
                <ul className="flex flex-wrap gap-2 pt-1" aria-label="Example group searches">
                  {SEARCH_GROUPS.map((g) => (
                    <li key={g} className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs sm:text-sm text-foreground">
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
                <div className="w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[300px]">
                  <DeviceFrame
                    lightSrc="/search-light.png"
                    darkSrc="/search-dark.png"
                    alt="Dex search for VC showing two partners at venture firms"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 4: ARCHITECTURE & SECURITY (Phone-Friendly) --- */}
        <section id="security" className="scroll-mt-16 py-16 sm:py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12 sm:mb-16 space-y-3">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                04 / PRIVACY
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.0] tracking-[-0.022em] font-semibold text-foreground">
                Private, and checked by you.
              </h2>
            </div>

            {/* Clean Editorial Columns with Responsive Margins */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
              {SECURITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.index}
                    className="flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                        <span>
                          {pillar.index} &middot; {pillar.eyebrow}
                        </span>
                        <Icon size={15} className="text-foreground" />
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                        {pillar.heading}
                      </h3>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {pillar.body}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-4 border-t border-border text-xs text-muted-foreground leading-relaxed">
                      {pillar.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1 w-1 rounded-full bg-foreground shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- SECTION 5: PRODUCT CLOSING (Phone-Friendly) --- */}
        <section className="border-t border-border bg-surface/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-28 flex flex-col md:flex-row items-start md:items-end justify-between gap-8 sm:gap-10">
            <div className="max-w-2xl space-y-4">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                DEX FOR IPHONE
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.0] tracking-[-0.022em] font-semibold text-foreground">
                Remember the details that matter to people.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-xl font-normal">
                Dex is in development. If you&apos;d like to try it, send me an email.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <MagneticLink strength={0.22}>
                <a
                  href="mailto:sharmaaaryan4012@gmail.com?subject=Dex%20iOS%20Inquiry"
                  data-cursor-hover
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs sm:text-sm font-semibold text-background transition-opacity hover:opacity-90"
                >
                  Request early access <ArrowUpRightIcon size={15} />
                </a>
              </MagneticLink>

              <MagneticLink strength={0.22}>
                <a
                  href="#overview"
                  data-cursor-hover
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-xs sm:text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle"
                >
                  Back to Top
                </a>
              </MagneticLink>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}