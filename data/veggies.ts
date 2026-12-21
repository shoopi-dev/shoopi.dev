import type { DocApp, LegalSection } from "./legal";
import { site } from "./site";

// forwarded by Porkbun to the personal inbox, as WordLah's and Eureka's are
const support = "veggies-support@shoopi.dev";

/** One tap from the support page: subject and a body skeleton, so every mail arrives sortable and complete. */
export const supportMail = (() => {
  const subject = "Veggies Beach support";
  const body = [
    "Hi Itay,",
    "",
    "Player ID (at the bottom of Settings): ",
    "Phone and OS version: ",
    "What I did: ",
    "What happened instead: ",
    "",
  ].join("\n");
  return `mailto:${support}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
})();

/**
 * Everything the Veggies Beach pages say. Keep it true to what the game does: the game repo
 * (~/Dev/VeggiesBeach/game, its README's Ads, Analytics, Purchases, Settings, Daily reminders and Leaderboards sections) is where each
 * sentence comes from, and a new SDK, data flow or analytics event changes this first.
 * The first release has no server and no sign-in: everything is in the save on the phone. The server version
 * (accounts, Apple and Google sign-in, live leaderboards) rewrites the account, leaderboard and sharing sections
 * before it ships.
 * Public since the App Store release on 2026-12-10; /beta stays out of search, linked only from /android, until Google Play opens the game to everyone.
 */
export const veggies = {
  name: "Veggies Beach",
  title: "Veggies Beach: a tile matching game on the beach",
  tagline: "Match three, clear the beach",
  subtitle:
    "Tap tiles into your basket and clear them in threes before the tide comes in. A new daily challenge every day, and 128 paper tiles to collect.",
  support,
  updated: "2026-12-21",
  url: "https://veggies.shoopi.dev",
  ogImage: "https://veggies.shoopi.dev/veggies/og.jpg", // 1200x630, public/veggies/og.jpg
  ogAlt: "Veggies Beach: the app icon, a dolphin tile among banana, watermelon, cherry and blueberry tiles on the beach, beside the name",
  store: {
    ios: { status: "live" as "soon" | "live", url: "https://apps.apple.com/app/veggies-beach-mahjong-puzzle/id6844932924" },
    // until Google Play opens the game to everyone, /get, the landing page and the apps list send Android phones to the
    // /android waitlist (since 2026-12-17), which links the closed beta (/beta). date: the day it lands, as /android
    // says it ("January 5"); empty until Google says
    android: {
      status: "soon" as "soon" | "live",
      url: "",
      date: "",
      intro:
        "We're so excited to bring Veggies Beach to Android! It's in closed beta now, and lands on Google Play in the coming weeks. Join the beta to play it today, and leave your email to hear the day it's out.",
      beta: "/beta",
    },
  },
  // until Google Play opens the game to everyone: a closed test needs 12 testers for 14 days (/beta, unlisted, as
  // WordLah's and Eureka's). shoopi-testers is the one group for all the apps
  beta: {
    group: "https://groups.google.com/g/shoopi-testers",
    optIn: "https://play.google.com/apps/testing/dev.shoopi.veggies",
    install: "https://play.google.com/store/apps/details?id=dev.shoopi.veggies",
  },

  faq: [
    {
      q: "How do I play?",
      a: "Tap a tile to put it in the basket at the bottom. Three of the same tile clear away. Only tiles that nothing covers can be picked. If the basket's seven spots fill up, the tide comes in and the level is lost.",
    },
    {
      q: "What do the helpers do?",
      a: "Undo puts your last pick back on the board, the Seagull takes a set of three away, and Shuffle mixes up the board. You start with 3 of each. When one runs out, get more with coins or by watching a short ad, from the daily reward, or in the store.",
    },
    {
      q: "What are the extra spot and the revive?",
      a: "The extra spot opens an 8th spot in the basket for one level. When the tide comes in, a revive lifts three tiles out of the basket so you can play on, once per level. Both cost coins or a short ad.",
    },
    {
      q: "How do I get coins?",
      a: "Claim the daily reward each day: seven days of coins and helpers, more each day, and Claim x2 doubles it for a short ad. In the store, watch a short ad for 100 free coins, then wait a minute for the next. You can also buy coins and bundles in the store.",
    },
    {
      q: "What is the daily challenge?",
      a: "A small warm-up beach, then a hard one. Everyone gets the same beaches on the same date. Try as often as you like until you win; your time counts, with 15 seconds added for each helper you used. Your first win of the day gives you a new tile.",
    },
    {
      q: "How do I get new tiles?",
      a: "Win the daily challenge: the first win each day drops a tile you do not have yet. Some are rare, with a blue frame, and some legendary, with a gold one. In My tiles, pick the 16 tiles you play with.",
    },
    {
      q: "Why does the leaderboard only show me?",
      a: "Leaderboards with players from everywhere are coming soon. Until then, the trophy shows your own card: your time today and your points this week.",
    },
    {
      q: "Can I change my name or picture?",
      a: "Yes, in Settings. New name rolls a new made-up name, and tapping your picture lets you pick one of your tiles.",
    },
    {
      q: "I watched a short ad and got nothing.",
      a: `The reward comes only when the ad has played to the end; closing it early gives nothing. If no ad is ready, the game says "No ads available right now": try again in a minute or two, and if ads never load on one Wi-Fi, it may block them, so try mobile data. If you watched it through and still got nothing, email me with your player ID and the time it happened.`,
    },
    {
      q: "How do I remove the ads?",
      a: "Buy Remove ads in the store. It removes the banner and the full-screen ads for good. Short ads you choose to watch, for coins, helpers or a revive, stay available.",
    },
    {
      q: "I got a new phone, or reinstalled the game.",
      a: "There is no account yet: your progress lives on your phone. Your phone's own backup, iCloud on iPhone or Google's backup on Android, can bring it back when you restore or reinstall. Remove ads always comes back: tap Restore purchases in Settings, signed in to the same Apple or Google account. Coins and helpers are part of your progress, so they come back only with it.",
    },
    {
      q: "I paid but nothing arrived.",
      a: `Coins and helpers are added the moment the store confirms the payment. For Remove ads, tap Restore purchases in Settings. If the store charged you and nothing arrived, email me with your player ID and the store's receipt, and I will sort it out.`,
    },
    {
      q: "How do I turn the daily reminders on or off?",
      a: "In Settings, use the Notifications switch. Reminders come at 10:00 your time on days your challenge is still open, and stop after three days away until you open the game again. If your phone has notifications for Veggies Beach turned off, the game offers to open your phone's settings.",
    },
    {
      q: "Where is my player ID?",
      a: "At the bottom of Settings, beside the game's version. It is a random code made on your phone, and it helps me find what happened when you write in.",
    },
    {
      q: "How do I change my ad privacy choices?",
      a: "Where the law asks for it, Settings has a Privacy choices row that opens Google's form again. On iPhone, whether ads may use your advertising identifier is in your iPhone's Settings under Privacy & Security, Tracking. On Android, your advertising ID is in your phone's Settings under Security & privacy (or Google), Ads.",
    },
    {
      q: "How do I delete my data?",
      a: "In Settings, tap Delete my data. Everything on this phone is deleted: your progress, coins, helpers, tiles and daily wins, and the game starts fresh with a new player ID and name. Remove ads can come back with Restore purchases.",
    },
    {
      q: "Can I get a refund?",
      a: "Purchases go through Apple or Google, and refunds are theirs to give. On iPhone, use reportaproblem.apple.com. On Android, use your Google Play order history.",
    },
  ],

  privacy: [
    {
      id: "short",
      title: "The short version",
      body: [
        "Veggies Beach has no account and no sign-in. Your progress, coins, helpers, tiles, daily wins and the made-up name the game gives you are kept on your phone, and nowhere else. Other players never see any of it.",
        "The game is free and paid for by ads from Google AdMob: a banner at the bottom, a full-screen ad now and then, and short ads you choose to watch for coins and helpers. To show them, Google's ad software in the app collects information from your phone, such as its internet address and how you interact with the ads, and on Android its advertising identifier. In the EEA, the UK and Switzerland the game asks for your consent first. On iPhone, the game asks once, through Apple's prompt, whether Google's ads may use your advertising identifier; you see the same number of ads either way.",
        "The game counts what is done in it with PostHog, such as levels played and ads watched, and reports its own errors, to learn what to make better: never your name. Purchases go through Apple or Google, and RevenueCat checks them. You can delete everything on your phone in Settings.",
      ],
    },
    {
      id: "who",
      title: "Who we are",
      body: [
        `Veggies Beach is made by ${site.fullName} (${site.handle}), an independent developer based in Singapore. For anything in this policy, or to make a request about your data, email ${support}.`,
      ],
    },
    {
      id: "kept",
      title: "What the game keeps on your phone",
      body: [
        "Everything below stays on your phone, in the game's own save. None of it is sent to me or to any server of mine: in this version there is none.",
      ],
      table: {
        head: ["What", "Why it exists"] as [string, string],
        rows: [
          ["Your levels, best scores and where you are in the tutorial", "So you carry on where you left off"],
          ["Your coins and helpers, the daily reward days you claimed, and Remove ads", "Your wallet, and what you bought"],
          ["Your daily challenge wins: the date, your time, your points, the helpers you used and the size of the beach", "Your card under the trophy, and your points this week"],
          ["The tiles you own and the 16 you play with", "My tiles"],
          ["A made-up name, such as Mellow Coral 62, and the tile you chose as your picture", "Your card under the trophy"],
          ["A random player ID, such as K7M2QP, made on your phone", "Settings shows it, so I can help when you write in; PostHog and RevenueCat receive it, as described below"],
          ["Your settings: sound, haptics, daily reminders and the rest", "So the game stays the way you set it"],
        ] as [string, string][],
      },
      after: [
        "Your phone's own backup may copy the save: iCloud on iPhone, and Google's backup on Android, which the game allows so your progress survives a new phone. Those copies are kept by Apple or Google in your own account, under their terms, and I cannot see them.",
        "Kept by Google's consent software where it applies: your answer to the ad consent form.",
      ],
    },
    {
      id: "ads",
      title: "Ads",
      body: [
        "Ads are served by Google AdMob, through the Google Mobile Ads software built into the game. Veggies Beach shows three kinds: a banner at the bottom of the screen; a full-screen ad when the game opens or comes back after a minute or more away, or when you come home from a level or go on to the next one, at most once every three minutes and never during the tutorial; and short ads that play only when you tap to watch one, for coins, a helper, the extra spot, a revive or a doubled daily reward.",
      ],
      list: [
        "What Google collects. To choose, show and measure ads and to prevent fraud, Google's software sends Google information such as your phone's advertising identifier (on Android, and on iPhone only if you allow tracking), an identifier for this app on your phone, your internet address and the rough location it implies, your phone's model, system and language, the app and its version, and which ads were shown and tapped. Google uses it as its own privacy policy describes, and explains how at policies.google.com/technologies/partner-sites.",
        "Consent. In the EEA, the UK and Switzerland, the game shows Google's consent form before any ads load, and your answer decides whether ads may be personalised and whether Google may store and read information on your phone for ads. Where the law gives you a choice, including in some US states, Privacy choices in Settings opens Google's form again, so you can change your answer at any time.",
        "Tracking on iPhone. Once, when you open the game, Google's software shows a short explanation and then Apple's prompt, which asks whether Veggies Beach may track your activity across other companies' apps and websites. Only if you allow it does Google receive your iPhone's advertising identifier, to personalise and measure ads; if you ask the game not to track, it never does, and you see the same number of ads. In the EEA, the UK and Switzerland the prompt comes only after the consent form, and only if you agreed to it. You can change your answer at any time in your iPhone's Settings, under Privacy & Security, Tracking.",
        "On Android, you can reset or delete your advertising ID in your phone's Settings, under Security & privacy (or Google), Ads.",
        "Remove ads, bought in the store, removes the banner and the full-screen ads for good. Short ads for coins and helpers stay available, since you choose each one.",
      ],
      after: [
        "I see only Google's totals for the game, such as how many ads were shown and what they earned. Nothing in them is about you.",
      ],
    },
    {
      id: "reminders",
      title: "Daily reminders",
      body: [
        "Daily reminders are off until you turn them on, after a daily challenge win or in Settings, and your phone asks for your permission first. Once they are on, the game reminds you at 10:00 your time on the next three days that still have a challenge to win, and goes quiet after that until you open the game again.",
        "Your phone schedules and shows the reminders itself, from inside the game. Nothing is sent anywhere to schedule or show them: there is no push service and no notification token. Turn them off in the game's Settings or in your phone's settings; Delete my data takes them away too.",
      ],
    },
    {
      id: "usage",
      title: "How the game is used",
      body: [
        "The game counts what is done in it, to learn what to make better: when it is opened and put away, which screens are seen, each level started, won, lost or left (with the level, whether it was the tutorial, a level or the daily challenge, and for the daily challenge which beach it was, how hard, and which try, how long it took, the helpers used, the tiles left and the score), each helper used, the extra spot or a revive taken and whether with coins or an ad, the tile a daily win dropped, the tutorial's steps, the daily reward claimed, daily reminders turned on or off and whether your phone allows notifications, short ads asked for and how they ended, full-screen ads shown and what each ad earned, as Google's software reports it, ads that could not load (which kind, and the error code Google's software gave), purchases and failed purchases (which product, never a payment detail), and your name or picture changed or your data deleted.",
        "When the game runs into an error, it reports it too: the error's message and where in the game's own code it happened. There is no other crash reporting, session recording or heat map.",
        "Each event carries a random identifier PostHog's software makes on your phone, and your player ID. Every event also carries your phone's system and model, its screen size, the game's version and your language. They never carry your name from the game, and there is no other name, email or account for them to carry.",
        "The events go from your phone to PostHog, in its EU cloud. PostHog may work out roughly where an event came from, its country and city, from the internet address it came from, and is set to discard the address without storing it.",
      ],
    },
    {
      id: "leaves",
      title: "What leaves your phone",
      list: [
        "Ad requests to Google, as described above.",
        "Usage counts and error reports, to PostHog, as described above.",
        "Purchases. Coins, helper packs, bundles and Remove ads are bought through Apple or Google with your store account, and I never see your card details. RevenueCat checks each purchase on the game's behalf, so what you bought is credited once, and Remove ads can be restored. RevenueCat receives your player ID, the store's receipt, and basic device and app version information, and never your progress. The store also asks it for your store's prices, so they show in your currency.",
        "Your phone's backup, to Apple or Google, if you have it turned on, as described above.",
        "Daily reminders never leave your phone: it schedules and shows them itself.",
        "Nothing else. Your name, your picture and your daily wins stay on your phone: the leaderboards with other players are not here yet.",
      ],
    },
    {
      id: "never",
      title: "What the game never collects",
      list: [
        "No account, no email, no password and no phone number",
        "No location permission: the game never asks where you are. Google may work out a rough location from your internet address, as described under Ads",
        "No contacts, photos, camera or microphone",
        "No session recording or heat maps",
      ],
    },
    {
      id: "site",
      title: "What this website collects",
      body: [
        "These pages are served from shoopi.dev, which uses Vercel Analytics and Speed Insights. Those measure page views and load performance in aggregate and do not use cookies to identify you or follow you across sites.",
        "If you join the waitlist for the Android version, the email you give is kept, with when you joined, only to send you the Google Play link the day Veggies Beach is out there. It is never used for anything else or shared, and it is deleted once that email is sent. To be taken off sooner, email me.",
      ],
    },
    {
      id: "legal",
      title: "Legal bases",
      body: [
        "If you are in the EEA or the UK: processing a purchase, with RevenueCat checking it, is necessary to provide what you bought (Article 6(1)(b) GDPR). Personalised ads, and Google storing and reading information on your phone for ads, rely on your consent (Article 6(1)(a)), given through Google's consent form. Counting usage, reporting errors and keeping the game working rest on legitimate interests (Article 6(1)(f)).",
      ],
    },
    {
      id: "sharing",
      title: "Who else is involved",
      list: [
        "Apple and Google process payments and hold the purchase record, and keep your phone's backup if you use it. Their terms and privacy policies apply.",
        "RevenueCat checks purchases and keeps their record against your player ID.",
        "Google shows and measures the ads, and decides how it uses what its ad software collects, under its own privacy policy.",
        "PostHog counts how the game is used and keeps its error reports, in its EU cloud.",
        "Vercel hosts this website, and Upstash keeps the Android waitlist's emails for it.",
      ],
      after: [
        "Google, RevenueCat, PostHog, Vercel and Upstash are companies in the United States, and some of the data may be processed there. Where it comes from the EEA or the UK, the transfer relies on the European Commission's standard contractual clauses or the EU-U.S. Data Privacy Framework.",
        "Nobody else. I do not sell your data or hand it to anyone.",
      ],
    },
    {
      id: "retention",
      title: "How long things are kept",
      list: [
        "On your phone: until you tap Delete my data in Settings, or delete the game.",
        "Your phone's backup: for as long as Apple or Google keeps it, under your account's settings.",
        "Usage counts and error reports: kept by PostHog for as long as the plan Veggies Beach is on keeps them, or until you ask for them to be deleted.",
        "Ad data: kept by Google as its own retention policy describes, at policies.google.com/technologies/retention.",
        "Purchase records: kept by Apple, Google and RevenueCat for as long as they need to honour a restore and to meet their tax and accounting obligations.",
      ],
    },
    {
      id: "rights",
      title: "Your rights and your choices",
      body: [
        "Delete my data in Settings deletes everything the game keeps on your phone and starts it fresh, with a new player ID and a new random identifier for PostHog, so nothing links the new start to the old one.",
        `What PostHog and RevenueCat hold is kept under your player ID. To get a copy of it, or to have it deleted, email ${support} with your player ID from the bottom of Settings (before you delete your data, since it changes then), and I will do it within 30 days.`,
        "For ads, the choices are in your hands: Privacy choices in the game where it applies, and your advertising ID on Android. Google also offers its own controls at myadcenter.google.com.",
        "If you are in the EEA or the UK you also have the right to complain to your local data protection authority.",
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        "Veggies Beach is not directed at children under 13, or under the age of digital consent where you live, and does not knowingly collect anything from them. There is no account to collect into, and what the game counts carries no name. If you believe a child has bought something, contact Apple or Google for a refund and email me.",
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "Your progress stays on your phone, protected by your phone's own security. What the game sends to Google, PostHog and RevenueCat travels encrypted. No system is perfect, and I will not pretend otherwise.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "If the game starts doing something new, such as accounts or leaderboards with other players, this page changes before that version ships, and the date at the top moves. Material changes will also be noted in the game's release notes.",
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
      title: "Who can use Veggies Beach",
      body: [
        "You need to be old enough to hold an App Store or Google Play account in your country, and old enough to agree to these terms where you live. If you are playing under a parent's account, they are agreeing on your behalf.",
      ],
    },
    {
      id: "what",
      title: "What Veggies Beach does",
      body: [
        "Veggies Beach is a tile matching game: tap tiles into a basket and clear them in threes, in levels and in a daily challenge, and collect tiles along the way. It runs on your device.",
      ],
    },
    {
      id: "stores",
      title: "The stores' own terms",
      body: [
        "You get the game from Apple's App Store or Google Play. Apple's Licensed Application End User License Agreement, and Google Play's Terms of Service, apply to that download and purchase alongside these terms. Where they conflict, the store's terms win. Apple and Google are not responsible for the game and have no obligation to support it; that is on me.",
      ],
    },
    {
      id: "account",
      title: "There is no account",
      body: [
        "You do not sign in, so your progress, coins, helpers and tiles live on your phone. Your phone's own backup can bring them back on a new phone or after a reinstall; without it, if you lose the phone, delete the game or tap Delete my data, they are gone, and I cannot recover them for you. Remove ads is the exception: Restore purchases brings it back from your store account.",
      ],
    },
    {
      id: "coins",
      title: "Coins and helpers",
      body: [
        "Coins and helpers are items for use in Veggies Beach only. They have no cash value, cannot be exchanged for money or moved to another person, and do not expire.",
        "You can buy coins, helper packs and bundles, earn coins and helpers from the daily reward and from short ads you watch to the end, and spend coins on helpers, the extra spot and revives. Each purchase is sold at the price shown in the game before you buy, in your store's currency. Prices and amounts may change; anything you already have stays yours.",
        "A purchase is credited once, when the store confirms it. Coins and helpers are kept with your progress on your phone, so they go wherever it goes, and are lost with it.",
      ],
    },
    {
      id: "noads",
      title: "Remove ads",
      body: [
        "Remove ads is one payment. It removes the banner and the full-screen ads for good. It is tied to the store account you bought it with, and Restore purchases brings it back on any phone signed in to that account. Apple and Google run separate systems, so a purchase on one does not carry to the other. Short ads for coins and helpers stay available, since you choose each one.",
      ],
    },
    {
      id: "refunds",
      title: "Payments and refunds",
      body: [
        "Payment is handled entirely by Apple or Google. I never see your card details. Their terms govern the transaction.",
        "Refunds are theirs to grant, not mine. On iOS, use reportaproblem.apple.com. On Android, use your Google Play order history. If a refund is granted, what it paid for may be taken back.",
      ],
    },
    {
      id: "use",
      title: "Acceptable use",
      list: [
        "Do not try to get coins, helpers or Remove ads without paying or watching for them, for example with modified builds of the game or tools that fake purchases or ads.",
        "Do not tap ads you have no interest in, or ask others to; Google may stop showing ads in the game if it sees invalid clicks.",
        "Do not use the game's art or brand to imply I endorse you or your product.",
        "Do not use the game to break the law where you are.",
      ],
    },
    {
      id: "ip",
      title: "Intellectual property",
      body: [
        "The game, its design, its tile art and the Veggies Beach name are mine.",
      ],
    },
    {
      id: "disclaimer",
      title: "Disclaimers",
      body: [
        'Veggies Beach is provided "as is", without warranties of any kind. I do not promise it will be free of bugs or available at all times. Scores, times and points are for fun, not for anything that matters.',
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: [
        "To the fullest extent the law allows, I am not liable for indirect or consequential loss arising from your use of the game, including lost progress. Where liability cannot be excluded, it is limited to what you paid in the game in the twelve months before the claim. Nothing here removes rights your local consumer law gives you.",
      ],
    },
    {
      id: "termination",
      title: "Ending things",
      body: [
        "You can stop playing at any time, and delete your data in Settings. If Veggies Beach ever closes, I will say so in the game well before.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: [
        "If these terms change, the date at the top of this page changes with them, and continuing to play means you accept the new version.",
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

/** What Veggies Beach's documents need to know of it. */
export const veggiesDoc: DocApp = {
  name: veggies.name,
  icon: "/veggies/icon.png",
  home: "/veggies",
  updated: veggies.updated,
  links: [
    { href: "/veggies", label: "Veggies Beach" },
    { href: "/veggies/privacy", label: "privacy" },
    { href: "/veggies/terms", label: "terms" },
    { href: "/veggies/support", label: "support" },
    { href: "https://shoopi.dev", label: "shoopi.dev" },
  ],
};
