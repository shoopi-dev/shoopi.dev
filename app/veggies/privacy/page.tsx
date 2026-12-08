import type { Metadata } from "next";
import { veggies as v, veggiesDoc } from "@/data/veggies";
import { DocContents, DocPage, LegalBody } from "@/components/doc";
import { social } from "@/lib/seo";

const description =
  "What Veggies Beach keeps on your phone, what Google's ads collect, what the game counts and reports, how purchases are checked, and what it never collects.";

export const metadata: Metadata = {
  title: "Privacy policy",
  description,
  alternates: { canonical: `${v.url}/privacy` },
  ...social({
    title: "Veggies Beach privacy policy",
    description,
    url: `${v.url}/privacy`,
    image: v.ogImage,
    imageAlt: v.ogAlt,
    siteName: v.name,
  }),
};

export default function PrivacyPage() {
  return (
    <DocPage app={veggiesDoc} title="Privacy policy">
      <DocContents sections={v.privacy} />
      <LegalBody sections={v.privacy} />
    </DocPage>
  );
}
