import type { Metadata } from "next";

/**
 * Veggies Beach pages carry the game's own icon in the tab and its own title suffix, as WordLah's and Eureka's do.
 * Public since the App Store release on 2026-12-10: in the sitemap and site.apps; /beta asks search engines to skip
 * it on its own. The icons in public/veggies come from the game's tools/build_icons.py.
 */
export const metadata: Metadata = {
  title: { default: "Veggies Beach", template: "%s | Veggies Beach" },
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
