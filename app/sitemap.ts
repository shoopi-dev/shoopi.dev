import type { MetadataRoute } from "next";

/* No lastModified, changeFrequency or priority. Google ignores the last two, and a lastmod that is
   `new Date()` on every deploy teaches it to distrust the first as well. Add lastModified back for a
   page only when it is the real date that page's content changed. */
const urls = [
  "https://shoopi.dev",
  "https://shoopi.dev/work",
  "https://stampstory.shoopi.dev",
  "https://stampstory.shoopi.dev/support",
  "https://stampstory.shoopi.dev/privacy",
  "https://stampstory.shoopi.dev/terms",
  "https://eureka.shoopi.dev",
  "https://eureka.shoopi.dev/android",
  "https://eureka.shoopi.dev/support",
  "https://eureka.shoopi.dev/privacy",
  "https://eureka.shoopi.dev/terms",
  "https://eureka.shoopi.dev/delete-account",
  "https://wordlah.shoopi.dev",
  "https://wordlah.shoopi.dev/android",
  "https://wordlah.shoopi.dev/support",
  "https://wordlah.shoopi.dev/privacy",
  "https://wordlah.shoopi.dev/terms",
  "https://wordlah.shoopi.dev/delete-account",
  "https://veggies.shoopi.dev",
  "https://veggies.shoopi.dev/android",
  "https://veggies.shoopi.dev/support",
  "https://veggies.shoopi.dev/privacy",
  "https://veggies.shoopi.dev/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return urls.map((url) => ({ url }));
}
