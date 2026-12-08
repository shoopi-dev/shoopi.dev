import type { Metadata } from "next";
import { veggies as v, veggiesDoc } from "@/data/veggies";
import { DocContents, DocPage, LegalBody } from "@/components/doc";
import { social } from "@/lib/seo";

const description =
  "The terms for playing Veggies Beach: your progress on your phone, coins and helpers, Remove ads, payments and refunds, and fair use.";

export const metadata: Metadata = {
  title: "Terms of use",
  description,
  alternates: { canonical: `${v.url}/terms` },
  ...social({
    title: "Veggies Beach terms of use",
    description,
    url: `${v.url}/terms`,
    image: v.ogImage,
    imageAlt: v.ogAlt,
    siteName: v.name,
  }),
};

export default function TermsPage() {
  return (
    <DocPage app={veggiesDoc} title="Terms of use">
      <DocContents sections={v.terms} />
      <LegalBody sections={v.terms} />
    </DocPage>
  );
}
