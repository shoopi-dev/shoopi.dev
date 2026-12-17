import type { Metadata } from "next";
import Link from "next/link";
import { veggies as v, veggiesDoc } from "@/data/veggies";
import { Rise, Pop } from "@/components/animate";
import { Lockup } from "@/components/lockup";
import { FooterLinks, footerClass } from "@/components/doc";
import { BackLink, HOME_URL, StoreBadge, StoreTrademarks } from "@/components/stampstory";
import { social } from "@/lib/seo";

const description =
  "Veggies Beach is a tile matching game on the beach: clear the tiles in threes before the tide comes in, play the daily challenge, and collect 128 paper tiles. Out now on iPhone, and coming soon to Android.";

export const metadata: Metadata = {
  title: { absolute: v.title },
  description,
  alternates: { canonical: v.url },
  ...social({
    title: v.title,
    description,
    url: v.url,
    image: v.ogImage,
    imageAlt: v.ogAlt,
    siteName: v.name,
  }),
};

/* one entrance timeline for the page (seconds) */
const T = {
  hero: 0.05,
  privacy: 0.6,
  footer: 0.7,
};

/** Until the landing page is designed (the app-landing-page skill), a plain one: what the game is, and its documents. */
export default function VeggiesPage() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col">
      <BackLink href={HOME_URL} label={<Lockup className="text-base" />} delay={T.hero} />

      <main className="flex flex-1 flex-col gap-4 px-4 pb-40 pt-6">
        {/* Hero */}
        <section className="flex flex-col items-center gap-5 px-2 pb-6 pt-16 text-center">
          <Pop delay={T.hero + 0.05}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/veggies/icon.png" alt="" className="h-20 w-20 rounded-[24px] shadow-lg sm:h-24 sm:w-24" />
          </Pop>
          <Rise
            as="h1"
            delay={T.hero + 0.12}
            className="font-display text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl"
          >
            {v.tagline}
          </Rise>
          <Rise as="p" delay={T.hero + 0.2} className="max-w-xl text-balance text-ink/70">
            {v.subtitle}
          </Rise>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <StoreBadge store="ios" href={v.store.ios.status === "live" ? v.store.ios.url : undefined} delay={T.hero + 0.32} />
            <StoreBadge
              store="android"
              href={v.store.android.status === "live" ? v.store.android.url : undefined}
              delay={T.hero + 0.38}
            />
          </div>
          {v.store.android.status !== "live" && (
            <Rise as="p" delay={T.hero + 0.42} className="text-sm text-ink/60">
              On Android?{" "}
              <Link
                href="/veggies/android"
                className="font-semibold whitespace-nowrap text-ink underline decoration-dotted underline-offset-4"
              >
                Join the waitlist
              </Link>
            </Rise>
          )}
          <Rise
            as="p"
            delay={T.hero + 0.46}
            className="mt-2 flex items-baseline gap-2 font-display text-base font-semibold text-ink/60"
          >
            made by
            <a href={HOME_URL} className="inline-flex transition-transform hover:scale-110 active:scale-95">
              <Lockup className="text-xl text-ink" />
            </a>
          </Rise>
        </section>

        {/* Privacy strip */}
        <section className="mt-14 flex flex-col items-center gap-2">
          <Pop delay={T.privacy} className="w-full">
            <div className="glass flex flex-col items-start gap-3 rounded-[22px] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-xl font-bold tracking-tight">Your beach stays on your phone.</h2>
                <p className="text-sm leading-relaxed text-ink/70">
                  No account and no sign-in: your progress, coins and tiles are kept on your phone, and Delete my data
                  in Settings clears them. The game is free and paid for by Google&apos;s ads, which ask for your
                  consent where the law says so; Remove ads takes the banner and the full-screen ads away for good.
                </p>
              </div>
              <Link
                href="/veggies/privacy"
                className="shrink-0 rounded-full border border-ink/15 bg-card px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                Read the policy
              </Link>
            </div>
          </Pop>
        </section>

        <Rise as="footer" delay={T.footer} className={footerClass}>
          <FooterLinks links={veggiesDoc.links} />
          <StoreTrademarks />
        </Rise>
      </main>
    </div>
  );
}
