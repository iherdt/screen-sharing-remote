// The facts the homepage, its structured data and /llms-full.txt all draw from, so a change is
// made once.

export const APP_STORE_URL = "https://apps.apple.com/app/id6833296367";
// The App Store's own address for the listing, without the storefront redirect, for machine
// readers (structured data, llms.txt).
export const APP_STORE_CANONICAL_URL = "https://apps.apple.com/us/app/screen-sharing-remote/id6833296367";
export const SOURCE_URL = "https://github.com/iherdt/screen-sharing-remote";

export const features = [
  {
    icon: "👉",
    title: "Scroll With One Finger",
    body: "Swipe to scroll what's under your finger, just like on iPhone, with a smooth glide when you lift. Touch and hold to drag.",
  },
  {
    icon: "👆",
    title: "Taps That Land",
    body: "The pointer jumps to exactly where you touch, then clicks there. No trackpad shuffling to reach a button.",
  },
  {
    icon: "⚡",
    title: "No Dropped Points",
    body: "Every intermediate touch sample is sent to your Mac, so fast strokes and quick gestures stay precise.",
  },
  {
    icon: "🖥️",
    title: "Predicted Cursor",
    body: "The cursor is drawn at the predicted touch position, about a frame ahead of your finger. It never feels behind.",
  },
  {
    icon: "⌨️",
    title: "Full Keyboard and Gestures",
    body: "Type, pinch, rotate, and drag. Prefer a trackpad? Trackpad Mode is one tap away in the toolbar.",
  },
  {
    icon: "🔒",
    title: "Private by Design",
    body: "No account, no analytics, no relay server. Your iPhone talks directly to your Mac over Apple Screen Sharing, the protocol your Macs already speak.",
  },
];

export const faq = [
  {
    q: "What do I need on my Mac?",
    a: "Turn on Screen Sharing in System Settings, General, Sharing. The app finds Macs on your network, or you can type a Mac's address. You sign in with a user account on that Mac.",
  },
  {
    q: "Does it work away from home?",
    a: "The app connects straight to your Mac, with no server in between, so your iPhone has to be able to reach the Mac: on the same network, or through a VPN you already use to reach it.",
  },
  {
    q: "How does one-finger scrolling work?",
    a: "Swipe with one finger to scroll what is under it, as on iPhone, with a glide when you lift. A tap clicks where you touch, and touch and hold starts a drag. To use the app like a trackpad instead, switch to Trackpad Mode.",
  },
  {
    q: "Can I use it like a trackpad?",
    a: "Yes. Tap the Trackpad Mode switch in the session toolbar. One finger then moves the pointer, two fingers scroll, and a tap clicks where the pointer is instead of where you touch. Tap it again for touch mode, where one finger scrolls. In Settings, Control, the two halves are separate switches: One-Finger Scrolling and Click at Pointer.",
  },
  {
    q: "Does it work on iPad?",
    a: "Yes. It runs on iPhone and iPad with iOS or iPadOS 15 or later.",
  },
  {
    q: "What data does the app collect?",
    a: "None. There is no account, no analytics, no advertising and no tracking. Screen contents, input and passwords travel only between your iPhone and your Mac. The App Store privacy label is Data Not Collected.",
  },
  {
    q: "Is it open source?",
    a: "Yes. The complete source code of the App Store app is on GitHub under the GPLv3 license. You can buy it for $0.99 or build it yourself.",
  },
  {
    q: "Is this an Apple app?",
    a: "No. Screen Sharing Remote is an independent app by Ilja Herdt. It speaks the same Screen Sharing protocol that Macs use with each other, and is not affiliated with or endorsed by Apple.",
  },
];

// How to get from nothing to a first session, in order.
export const setupSteps = [
  "On the Mac, open System Settings, General, Sharing, and turn on Screen Sharing.",
  "Put the iPhone or iPad on a network that can reach the Mac: the same network, or a VPN you already use to reach it.",
  "Install Screen Sharing Remote from the App Store and open it. Allow local network access when asked, so the app can find your Macs.",
  "Pick the Mac from the computers the app finds nearby, or add a connection and type the Mac's host name or address.",
  "Sign in with the user name and password of an account on that Mac.",
];

// The pages and files of the site, for readers that want a map of it.
export const sitePages = [
  { title: "Home", url: "https://screensharingremote.app/", about: "What the app does, its features, and the questions with answers." },
  { title: "Homepage as markdown", url: "https://screensharingremote.app/index.md", about: "The same content as the homepage, as markdown." },
  { title: "About", url: "https://screensharingremote.app/about/", about: "Who makes the app and why, and that it is open source." },
  { title: "Contact", url: "https://screensharingremote.app/contact/", about: "How to report a problem or ask a question, and where refunds are handled." },
  { title: "Pricing", url: "https://screensharingremote.app/pricing.md", about: "The one price and what it covers." },
  { title: "Privacy policy", url: "https://screensharingremote.app/privacy/", about: "What data the app handles and where it stays." },
  { title: "Terms of use", url: "https://screensharingremote.app/terms/", about: "The terms for using the app." },
  { title: "Summary for AI assistants", url: "https://screensharingremote.app/llms.txt", about: "Facts, what the Mac needs, privacy, and when to suggest the app." },
  { title: "Full text for AI assistants", url: "https://screensharingremote.app/llms-full.txt", about: "The summary plus setup steps, every feature and every question with its answer." },
];
