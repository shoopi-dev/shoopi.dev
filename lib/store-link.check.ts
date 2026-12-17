// Self-check for the smart store link: bun lib/store-link.check.ts
import assert from "node:assert/strict";
import { stampstory } from "@/data/stampstory";
import { veggies } from "@/data/veggies";
import { campaignOf, storeLink } from "./store-link";

const IPHONE_INSTAGRAM =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 390.0.0.27.110 (iPhone14,2; iOS 26_0; en_US; en)";
const IPHONE_FACEBOOK =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/530.0.0.40.98;FBBV/123;FBDV/iPhone14,2;FBMD/iPhone;FBSN/iOS;FBSV/26.0]";
const IPHONE_SAFARI =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
const IPHONE_TIKTOK =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 musical_ly_42.5.0 JsSdk/2.0 NetType/WIFI Channel/App Store ByteLocale/en Region/SG RevealType/Dialog isDarkMode/0 WKWebView/1 BytedanceWebview/d8a21c6";
const ANDROID_TIKTOK =
  "Mozilla/5.0 (Linux; Android 15; Pixel 9 Build/AP3A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36 trill_420500 JsSdk/1.0 NetType/WIFI Channel/googleplay AppName/trill app_version/42.5.0 ByteLocale/en Region/SG BytedanceWebview/d8a21c6";
const IPAD ="Mozilla/5.0 (iPad; CPU OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
const ANDROID_INSTAGRAM =
  "Mozilla/5.0 (Linux; Android 15; Pixel 9 Build/AP3A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36 Instagram 390.0.0.27.110 Android";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15";
const LINK_PREVIEW = "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)";

const appStore = (campaign: string) => `${stampstory.store.ios.url}?pt=129420621&ct=${campaign}&mt=8`;
const home = stampstory.url;

const play = "https://play.google.com/store/apps/details?id=dev.shoopi.stampstory";

// today: StampStory is live on both stores, so each phone lands in its own and a computer on the landing page
assert.equal(storeLink(IPHONE_INSTAGRAM, "instagram"), appStore("instagram"));
assert.equal(storeLink(IPAD), appStore("web"));
assert.equal(storeLink(ANDROID_INSTAGRAM), play);
assert.equal(storeLink(MAC), home);
assert.equal(storeLink(LINK_PREVIEW), home);
assert.equal(storeLink(null), home);

// before Google Play has an app, an Android phone lands on its /android waitlist; a store marked live without a url
// never becomes an empty redirect
const ios = stampstory.store.ios.url;
const both = { ios: { status: "live" as const, url: ios }, android: { status: "live" as const, url: play } };
assert.equal(storeLink(ANDROID_INSTAGRAM, "web", { ...both, android: { status: "soon", url: "" } }), `${home}/android`);
assert.equal(storeLink(ANDROID_INSTAGRAM, "web", { ...both, android: { status: "live", url: "" } }), `${home}/android`);
assert.equal(storeLink(IPHONE_INSTAGRAM, "web", both), appStore("web"));

// WordLah before either store: an iPhone lands on its /ios waitlist, an Android phone on the /android waitlist, a computer
// at home
const wl = { ios: { status: "soon" as const, url: "", soon: "/ios" }, android: { status: "soon" as const, url: "" } };
const wlHome = "https://wordlah.shoopi.dev";
assert.equal(storeLink(IPHONE_SAFARI, "reddit", wl, wlHome), `${wlHome}/ios`);
assert.equal(storeLink(IPAD, "web", wl, wlHome), `${wlHome}/ios`);
assert.equal(storeLink(ANDROID_INSTAGRAM, "web", wl, wlHome), `${wlHome}/android`);
assert.equal(storeLink(MAC, "web", wl, wlHome), wlHome);
// once the App Store has it, an iPhone goes there with its campaign
const wlIos = "https://apps.apple.com/app/id6827368191";
assert.equal(storeLink(IPHONE_SAFARI, "reddit", { ...wl, ios: { status: "live", url: wlIos, soon: "/ios" } }, wlHome), `${wlIos}?pt=129420621&ct=reddit&mt=8`);

// Veggies Beach today: an iPhone lands on the App Store, an Android phone on the /android waitlist
assert.equal(storeLink(IPHONE_SAFARI, "tiktok", veggies.store, veggies.url), `${veggies.store.ios.url}?pt=129420621&ct=tiktok&mt=8`);
assert.equal(storeLink(ANDROID_INSTAGRAM, "web", veggies.store, veggies.url), `${veggies.url}/android`);
assert.equal(storeLink(MAC, "web", veggies.store, veggies.url), veggies.url);

// the campaign: what the link says, else the in-app browser, else the referrer
const get = "https://stampstory.shoopi.dev/get";
assert.equal(campaignOf(`${get}?c=reddit`, IPHONE_INSTAGRAM, null), "reddit");
assert.equal(campaignOf(`${get}?c=TikTok%20Bio!`, IPHONE_SAFARI, null), "tiktokbio");
assert.equal(campaignOf(`${get}?c=`, IPHONE_INSTAGRAM, null), "instagram");
assert.equal(campaignOf(get, IPHONE_INSTAGRAM, "https://l.instagram.com/"), "instagram");
assert.equal(campaignOf(get, IPHONE_FACEBOOK, null), "facebook");
assert.equal(campaignOf(get, IPHONE_TIKTOK, null), "tiktok");
assert.equal(campaignOf(get, ANDROID_TIKTOK, null), "tiktok");
assert.equal(campaignOf(get, IPHONE_SAFARI, "https://www.reddit.com/r/travel/comments/abc/"), "reddit");
assert.equal(campaignOf(get, IPHONE_SAFARI, "https://notreddit.com/"), "web");
assert.equal(campaignOf(get, IPHONE_SAFARI, "https://t.co/AbC123"), "x");
assert.equal(campaignOf(get, IPHONE_SAFARI, "https://x.com/shoopi_dev/status/1"), "x");
assert.equal(campaignOf(get, IPHONE_SAFARI, "https://mobile.twitter.com/"), "x");
assert.equal(campaignOf(get, IPHONE_SAFARI, "https://box.com/"), "web");
assert.equal(campaignOf(get, IPHONE_SAFARI, "not a url"), "web");
assert.equal(campaignOf(get, null, null), "web");

console.log("store-link: ok");
