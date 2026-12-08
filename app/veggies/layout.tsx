import type { Metadata } from "next";

/**
 * Veggies Beach pages carry the game's own icon in the tab and its own title suffix, as WordLah's and Eureka's do.
 * Unlisted until launch: the stores and AdMob's consent message need the privacy policy and support pages before the
 * game is out, but search engines are asked to skip them. The day it ships: drop `robots`, add the pages to the
 * sitemap and Veggies Beach to site.apps. The icons in public/veggies come from the game's tools/build_icons.py.
 */
export const metadata: Metadata = {
  title: { default: "Veggies Beach", template: "%s | Veggies Beach" },
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: "/veggies/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/veggies/icon.png", sizes: "256x256", type: "image/png" },
    ],
    apple: [{ url: "/veggies/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function VeggiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
