import type { LegalSection } from "./legal";
import { site } from "./site";

// forwarded by Porkbun to the personal inbox; create the forward before this goes live
const support = "stampstory-support@shoopi.dev";
// marketing copy only; the app and the terms always defer to the price the store shows
const plans = { yearly: "$4.99", monthly: "$0.99", lifetime: "$12.99" };

/** One tap from the support page: subject and a body skeleton, so every mail arrives sortable and complete. */
export const supportMail = (() => {
  const subject = "StampStory support";
  const body = [
    "Hi Itay,",
    "",
    "Phone and OS version: ",
    "What I did: ",
    "What happened instead: ",
    "",
  ].join("\n");
  return `mailto:${support}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
})();

/**
 * Everything the StampStory pages say. Keep this true to what the app actually does -
 * the privacy copy is derived from the settings keys in the app repo's README.
 */
export const stampstory = {
  name: "StampStory",
  tagline: "Where have you been?",
  subtitle:
    "Mark every country you have ever visited and turn it into a passport. Share it with friends and see where they have been.",
  bundleId: "dev.shoopi.stampstory",
  support,
  updated: "2026-12-14",
  url: "https://stampstory.shoopi.dev",
  ogImage: "https://stampstory.shoopi.dev/stampstory/og-story.jpg", // 1200x630, public/stampstory/og-story.jpg
  developer: {
    name: site.fullName,
    handle: site.handle,
    country: "Singapore",
  },
  // live on both: the App Store since 2026-09-25, Google Play since 2026-11-03 (/android and /beta send people there)
  store: {
    ios: { status: "live" as "soon" | "live", url: "https://apps.apple.com/app/id6809707590" },
    android: { status: "live" as "soon" | "live", url: "https://play.google.com/store/apps/details?id=dev.shoopi.stampstory" },
  },

  /** The landing page's scroll story (components/stampstory-landing): a sample traveler's trip, told in stages. */
  story: {
    question: { before: "How many countries have ", you: "you", after: " been to?" },
    um: "Um...",
    // the answer everyone gives, crossing itself out
    guesses: ["17?", "20?", "Maybe 25?"],
    hint: "let's count",
    stages: [
      { step: "01 · mark", title: "Every trip, one tap.", body: "Tap where you have been on the globe, or tick countries off a list. Each one fills in with its own color." },
      { step: "02 · count", title: "So that's 23.", body: "Not 20, not 25. Your whole world, counted for you, on a globe you can spin." },
      { step: "03 · passport", title: "Your passport fills itself.", body: "A stamp for every new rank and continent, and a bar for each part of the world." },
      { step: "04 · share", title: "Post it.", body: "Your passport becomes a story-sized card. Post it to your Stories or send it to friends, and see where they have been." },
      { step: "05 · welcomes", title: "Land. Get welcomed.", body: "Touch down somewhere new and your phone says hello. Tap it and the country is stamped. That's how Kenya got on Sam's map." },
    ],
    traveler: "Sam Rivera",
    // in the order the story marks them: Japan, France and Peru first
    trip: [
      "Japan", "France", "Peru", "Chile", "Argentina", "Mexico", "United States of America", "Portugal", "Spain",
      "Morocco", "Italy", "Germany", "Greece", "Egypt", "Israel", "Kenya", "South Africa", "Thailand", "Vietnam",
      "Singapore", "Indonesia", "Australia", "New Zealand",
    ],
    count: { one: "country", many: "countries", world: "of the world", continents: "continents" },
    passport: "StampStory passport",
    post: "Post it",
    posted: "Posted to your story",
    welcome: { from: "StampStory", when: "now", title: "Welcome to Kenya 🇰🇪", body: "Tap to stamp it on your map." },
    end: {
      title: "Where have you been?",
      facts: [
        { title: "No account. No server.", body: "Your countries live on your phone and never leave it." },
        { title: "14 themes", body: "Sky and Night Lights are free. Each one paints the whole world." },
        { title: "English and 日本語", body: "Every country, in the names your maps use." },
      ],
      again: "Watch again",
    },
    bar: { ios: "On iPhone now", android: "On Android now" },
    skip: { long: "Skip to the end", short: "Skip" },
  },

  steps: [
    { n: "01", title: "Mark where you've been", body: "Tap countries on the globe, or tick them off the list in one go." },
    { n: "02", title: "Watch the passport fill", body: "Stamps and continents appear every time you add a country." },
    { n: "03", title: "Share it", body: "Post your passport to your Stories or send it to friends, and see where they have been." },
  ],

  gold: {
    title: "StampStory Gold",
    plans,
    line: "By the year, by the month, or once for life.",
    perks: [
      "Every theme, not just the two free ones",
      "All twelve traveler avatars",
      "A golden passport and Gold milestone cards",
      "New themes and styles every season",
    ],
  },

  faq: [
    {
      q: "How do I mark a country?",
      a: "Tap it on the globe. To add a lot at once, open the search button and tick them off the list; tapping a row flies the globe there instead, so you can check you picked the right place.",
    },
    {
      q: "Do I need an account?",
      a: "No. StampStory has no sign-in at all. Your countries are stored on your phone, so there is nothing to log into and nothing to forget.",
    },
    {
      q: "Where is my travel data stored?",
      a: "On your device, in the app's own settings storage. It is not uploaded anywhere and I cannot see it. That also means it is not backed up by me: if you delete the app, it is gone.",
    },
    {
      q: "Why does the app never ask when I visited?",
      a: "Because asking would make marking twenty countries a chore. The app quietly notes the day you ticked a country so it can tell you what is new, and never asks you for a date.",
    },
    {
      q: "What does StampStory Gold include?",
      a: "Every theme, all twelve avatars, gold paper on your passport and a Gold style for every milestone card, with new themes and styles every season. Take it by the year, by the month, or once for life; the app shows the price in your currency before you pay.",
    },
    {
      q: "How do I cancel Gold?",
      a: "Yearly and monthly renew until you cancel. On an iPhone, open Settings, tap your name, then Subscriptions, or tap Manage subscription in the app's Profile. On Android, open the Play Store, your profile, then Payments and subscriptions. Gold stays on until the end of the period you paid for. Lifetime never renews, so there is nothing to cancel.",
    },
    {
      q: "I bought Gold and it is gone after reinstalling. What now?",
      a: "Tap Restore on the Gold screen, at the bottom of the Passport tab, or in your Profile. Your purchase lives on your App Store or Google Play account, so it comes back on any device signed in to the same account.",
    },
    {
      q: "Can I move Gold from my iPhone to an Android phone?",
      a: "No. Apple and Google run separate purchase systems and there is no account tying them together. A purchase made on one store works only on that store.",
    },
    {
      q: "How do I delete my data?",
      a: "Delete the app. Everything the app stored goes with it, because none of it lives anywhere else. Your purchase record stays with Apple or Google, so Gold still restores if you install again.",
    },
    {
      q: "A country is missing, misnamed, or the wrong shape.",
      a: `Email me at ${support} and tell me which one. Borders and names come from a public dataset and I would rather fix a real complaint than argue with a map.`,
    },
    {
      q: "Can I get a refund?",
      a: "Refunds are handled by Apple and Google, not by me. On iOS use reportaproblem.apple.com; on Android use the Play Store order history. I have no way to issue one myself.",
    },
  ],

  privacy: [
    {
      id: "short",
      title: "The short version",
      body: [
        "StampStory has no accounts and no server. The countries you mark, your name and your avatar live on your phone and nowhere else.",
        "If you turn on welcomes, or tap the location button, the app uses your phone's location on the phone itself, to tell which country you are in and to show you on your globe. Your location never leaves your phone.",
        "Two things leave your device. For Gold, the app asks RevenueCat whether Gold is active and what it costs, under an anonymous identifier made for that install, and a purchase sends the store receipt along. And the app counts how it is used, such as when it is opened, which share button is tapped and when the Gold screen shows, under a random identifier made for that install. Neither carries your name, your countries, how many you have marked or anything you made.",
      ],
    },
    {
      id: "who",
      title: "Who we are",
      body: [
        `StampStory is made by ${site.fullName} (${site.handle}), an independent developer based in Singapore. For anything in this policy, or to make a request about your data, email ${support}.`,
      ],
    },
    {
      id: "device",
      title: "What stays on your device",
      body: [
        "All of this is written to your phone's local app storage. It is never transmitted, and I have no way to read it. The one exception is the random identifier for usage counts, described below, which goes with each count.",
      ],
      table: {
        head: ["What", "Why it exists"] as [string, string],
        rows: [
          ["The countries you marked", "The whole point of the app"],
          ["The day you marked each one", "So the app can tell you what is new since your last visit. You are never asked for a date"],
          ["Your name", "Printed on the passport card and its machine-readable strip"],
          ["Your avatar and theme", "How your passport looks"],
          ["Whether Gold is active", "An offline copy of your purchase status, so the app works without a connection"],
          ["Whether you finished onboarding", "So it is not shown twice"],
          ["Whether welcomes are on, and whether you were offered them", "So the offer is shown once and your choice is kept"],
          ["The country the app last saw you in, and the day it welcomed you to each country", "So a welcome comes once a stay, and not again within a month. Only the two-letter country code is kept, never a position"],
          ["A random identifier for this install", "So usage counts can tell one install from another. It is made by the app, linked to nothing about you, and gone when you delete the app"],
          ["Usage counts not sent yet", "Counts wait here while there is no connection, such as on a flight, and are sent once there is one. The newest 500 are kept"],
          ["Whether the app asked where it was installed from, and whether it asked how you found it", "So each is asked once"],
        ] as [string, string][],
      },
    },
    {
      id: "location",
      title: "Location and notifications",
      body: [
        "Both are optional and off until you turn them on. The app asks for them only when you turn on welcomes (from the sheet on the globe, or the switch in Profile) or tap the location button, and you can turn either off at any time in your phone's settings.",
        "Welcomes. When your phone arrives in a country that is not on your map yet, StampStory shows a notification inviting you to stamp it. There is no server, so your phone itself has to notice the arrival:",
      ],
      list: [
        "On iPhone, with location set to Always, iOS wakes the app when you move a significant distance (a new cell tower, a landing). The app looks up which country that position is in, on the phone, against the map it ships with. With location set to While Using, or off, it checks again when you open the app, and in the background now and then using your phone's time zone.",
        "On Android, welcomes use no location at all: the app reads the country code of the mobile network your phone is on, and your time zone, both of which Android shares with apps without a permission.",
        "Notifications are created by the app on your phone. No push service is involved, and nothing is sent to learn when to show one.",
      ],
      after: [
        "The location button and the \"You\" bubble on the globe use your approximate position, while the app is open, to show where you are. That position is kept in memory only, never written to storage, and forgotten when you close the app or turn location off.",
        "Your position is never sent to me or to anyone else, never logged, and never put on a share image.",
      ],
    },
    {
      id: "leaves",
      title: "What leaves your device",
      body: ["Three things, and no more."],
      list: [
        "Gold. When the app starts, and when you open the Gold screen, it asks RevenueCat whether Gold is active on your store account and what it costs, so a refund or an ended subscription switches Gold off and the prices shown are your store's. Buying or restoring Gold goes through Apple or Google, and RevenueCat validates the receipt on my behalf. RevenueCat receives an anonymous identifier it generates for that install, the random identifier for usage counts (so it can tell PostHog about your subscription, below), the store receipt when there is one, and basic device and app version information. It does not receive your name, your countries, or anything else from the app. RevenueCat's own privacy policy applies to that data.",
        "Usage counts. The app counts what is done in it, to learn what to make better: when it is opened and put away, which onboarding pages are reached and which one it is finished from, when a share sheet opens and which share button sends a card (with the kind of card and its style, never what is on it), which theme is picked, which tab, the search, the profile and the location button are opened (never what you search for), whether the globe was zoomed and whether your map was changed during a visit (once a visit at most, never which countries or how many), when the Gold screen shows and what opened it, when Gold is bought or restored and which plan, and when a purchase is cancelled or fails, when welcomes are turned on or a welcome is tapped, when the rating page shows, how long the app takes to open and how smoothly the globe turns. On Android it also counts, once, the link the app was installed from, as Google Play tells it (the campaign name, such as a TikTok link; nothing about you). Once, the app asks how you found StampStory, and your answer is counted if you give one. Each count carries the random identifier made for that install, whether Gold is on, your theme, your phone's system and model, the app version, your language and your time zone. Counts never carry your countries, how many you have marked, your name or your position. They wait on your phone until there is a connection, then go to PostHog, in its EU cloud. PostHog works out roughly where a count came from, its country, city and area, from the internet address it came from, and then discards the address without storing it. RevenueCat also tells PostHog, under the same random identifier, when Gold is bought, renews, is cancelled, refunded, ends or has a billing problem, with the plan and its price.",
        "The image you share. When you tap Share, the passport image is handed to your phone's share sheet and goes wherever you send it. That is your action and your choice of destination; it does not pass through me.",
      ],
    },
    {
      id: "never",
      title: "What the app never collects",
      list: [
        "No account, email address, phone number or password",
        "No location history. Location is used on your phone only, as described above, and never leaves it",
        "No contacts, camera, microphone or photo library reads. If you choose Save Image in the share sheet, iOS asks your permission and the app writes that one image; it never reads your library",
        "No advertising identifier and no tracking across apps, so no App Tracking Transparency prompt",
        "No crash SDK, session recording or heat maps. Usage counts never include your countries, as described above",
      ],
    },
    {
      id: "site",
      title: "What this website collects",
      body: [
        "These pages are served from shoopi.dev, which uses Vercel Analytics and Speed Insights. Those measure page views and load performance in aggregate and do not use cookies to identify you or follow you across sites.",
      ],
    },
    {
      id: "legal",
      title: "Legal bases",
      body: [
        "If you are in the EEA or the UK: processing a purchase is necessary to perform the contract you enter when you buy Gold (Article 6(1)(b) GDPR). Validating receipts to stop fraudulent unlocks, and checking at launch whether Gold is still active, rest on legitimate interests (Article 6(1)(f)), and so does counting how the app is used, to learn what to make better. Everything else never reaches me, so there is nothing to have a basis for.",
      ],
    },
    {
      id: "sharing",
      title: "Who else is involved",
      list: [
        "Apple and Google process the payment and hold the purchase record. Their terms and privacy policies apply.",
        "RevenueCat validates receipts, stores the purchase status against an anonymous install identifier, and tells PostHog of renewals, cancellations and refunds under the usage counts' identifier.",
        "PostHog keeps the usage counts, in its EU cloud.",
        "Vercel hosts this website.",
      ],
      after: [
        "Each of these providers is bound by its own agreement with me to protect the data at least as well as this policy does, and to use it only to provide the service described here.",
        "RevenueCat, PostHog and Vercel are companies in the United States, and some of the data may be processed there. Where it comes from the EEA or the UK, the transfer relies on the European Commission's standard contractual clauses.",
        "Nobody else. Your data is not sold, rented, or shared for advertising, ever.",
      ],
    },
    {
      id: "retention",
      title: "How long things are kept",
      list: [
        "On-device data: until you delete it in the app or delete the app itself.",
        "Purchase records: kept by RevenueCat, Apple and Google for as long as they need to honour a restore and to meet their own tax and accounting obligations.",
        "Usage counts: kept by PostHog for as long as the plan StampStory is on keeps them.",
      ],
    },
    {
      id: "rights",
      title: "Your rights and your choices",
      body: [
        "Deleting the app removes everything StampStory stored on your phone. There is no server-side copy of your map to request, correct, or export, because there is no server.",
        "Usage counts are filed under a random install identifier, not under you, so I cannot find yours from your name or email. Deleting the app ends them: a new install gets a new identifier.",
        `For the purchase record held on my behalf, you can ask me to access or delete it. Email ${support} from the address you use with your store account and tell me what you need. If you delete the purchase record, restoring Gold may no longer work.`,
        "If you are in the EEA or the UK you also have the right to complain to your local data protection authority.",
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        "StampStory is not directed at children under 13, or under the age of digital consent where you live, and does not knowingly collect anything from them. There is nothing to collect: the app has no account and no messaging. If you believe a child has bought Gold, contact Apple or Google for a refund and email me.",
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "Your travel data never travels, which removes most of the risk. Traffic to the stores, RevenueCat and PostHog is encrypted in transit. No system is perfect, and I will not pretend otherwise.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "If the app starts doing something new, this page changes before that version ships, and the date at the top moves. Material changes will also be noted in the app's release notes.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [`${support} - I read everything and aim to reply within a few days.`],
    },
  ] satisfies LegalSection[],

  terms: [
    {
      id: "who",
      title: "Who can use StampStory",
      body: [
        "You need to be old enough to hold an App Store or Google Play account in your country, and old enough to agree to these terms where you live. If you are using the app under a parent's account, they are agreeing on your behalf.",
      ],
    },
    {
      id: "what",
      title: "What StampStory does",
      body: [
        "StampStory lets you mark countries you have visited on a globe and turns that into a shareable passport image. It runs entirely on your device. It is a keepsake, not a travel document, an itinerary tracker, or a source of geographic truth.",
      ],
    },
    {
      id: "stores",
      title: "The stores' own terms",
      body: [
        "You get the app from Apple's App Store or Google Play. Apple's Licensed Application End User License Agreement, and Google Play's Terms of Service, apply to that download and purchase alongside these terms. Where they conflict, the store's terms win. Apple and Google are not responsible for the app and have no obligation to support it; that is on me.",
      ],
    },
    {
      id: "account",
      title: "There is no account",
      body: [
        "You do not sign in, so there is nothing to suspend and no password to lose. It also means your data is only as safe as your phone. If you lose the device or delete the app, the countries you marked are gone, and I cannot recover them for you.",
      ],
    },
    {
      id: "gold",
      title: "StampStory Gold",
      body: [
        "Gold comes as a one-time lifetime purchase and, from version 1.0.2 of the app, as a yearly or a monthly subscription. Each is sold at the price shown in the app before you buy, in your store's currency.",
        "A subscription renews automatically at the end of each period until you cancel it. Your store charges you when you confirm the purchase, and again for each renewal within the 24 hours before the period ends.",
        "Cancel any time in your store account's subscription settings (on an iPhone: Settings, your name, Subscriptions), at least 24 hours before the period ends to avoid the next charge. Gold stays on until the end of the period you paid for.",
        "If a subscription's price goes up, your store tells you before the change applies, and asks for your consent where the law or the store requires it.",
        "The lifetime purchase is one payment: it does not renew and does not expire.",
        "Gold unlocks the full set of themes and avatars and the Gold card styles. What is included may grow over time; I will not take away something that was part of Gold when you bought it.",
        "The purchase is tied to the store account you bought it with. Apple and Google run separate systems, so a purchase on one does not carry to the other. Restore purchase brings it back on any device signed in to the same store account.",
      ],
    },
    {
      id: "refunds",
      title: "Payments and refunds",
      body: [
        "Payment is handled entirely by Apple or Google. I never see your card details. Their terms govern the transaction.",
        "Refunds are theirs to grant, not mine. On iOS, use reportaproblem.apple.com. On Android, use your Play Store order history. If a refund is granted, Gold is switched off.",
      ],
    },
    {
      id: "use",
      title: "Acceptable use",
      list: [
        "Do not try to unlock paid features without paying for them, or distribute modified builds of the app.",
        "Do not use the app's imagery or brand to imply I endorse you or your product.",
        "Do not use the app to break the law where you are.",
      ],
    },
    {
      id: "content",
      title: "Your content",
      body: [
        "The countries you mark, your name, and the images you export are yours. I claim no rights over them and no copy reaches me. Where you share an image, and who sees it, is entirely up to you.",
      ],
    },
    {
      id: "ip",
      title: "Intellectual property",
      body: [
        "The app, its design, its mascot and the StampStory name are mine. Map geometry comes from Natural Earth, which is in the public domain. Country flags are rendered by your operating system's emoji font.",
      ],
    },
    {
      id: "borders",
      title: "About borders and names",
      body: [
        "Country shapes, names and the continent each is grouped under come from a public dataset chosen because it is neutral and widely used. They are not a political statement, a claim about any territory, or an endorsement of any position. If a boundary in the app matters to you, please read it as cartography, not opinion.",
      ],
    },
    {
      id: "disclaimer",
      title: "Disclaimers",
      body: [
        'StampStory is provided "as is", without warranties of any kind. I do not promise it will be free of bugs, available at all times, or accurate about geography. Counts, percentages and stamps are for fun, not for anything that matters.',
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: [
        "To the fullest extent the law allows, I am not liable for indirect or consequential loss arising from your use of the app, including lost data. Where liability cannot be excluded, it is limited to what you paid for Gold in the twelve months before the claim. Nothing here removes rights your local consumer law gives you.",
      ],
    },
    {
      id: "termination",
      title: "Ending things",
      body: [
        "You can stop using StampStory at any time by deleting it. I may stop distributing or updating the app, though anything already installed keeps working as-is.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: [
        "If these terms change, the date at the top of this page changes with them, and continuing to use the app means you accept the new version.",
      ],
    },
    {
      id: "law",
      title: "Governing law",
      body: [
        "These terms are governed by the laws of Singapore, without regard to conflict-of-law rules. Mandatory consumer protections in your country of residence still apply to you.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [support],
    },
  ] satisfies LegalSection[],
};
