import type { SeoCase } from "@/types";

/**
 * Search work, with the numbers it produced.
 *
 * Rule for this file: only what Search Console actually reports, for properties I own or
 * was paid to work on. Screenshots live in /public/seo and are cropped to the report itself —
 * no browser chrome, no account details, nothing private in frame.
 */
export const SeoCases: SeoCase[] = [
  {
    slug: "tailormart-shop",
    site: "tailormart.shop",
    url: "https://tailormart.shop/",
    period: "Oct – Dec 2026",
    headline: "8.1% CTR at position 4, in a category with no incumbent",
    summary:
      "A B2B marketplace for tailoring supplies, ranking in the top five for the searches that matter and converting more than one in twelve of them.",
    metrics: [
      { label: "Clicks", value: "426" },
      { label: "Impressions", value: "5.25K" },
      { label: "CTR", value: "8.1%" },
      { label: "Avg. position", value: "4" },
    ],
    work: [
      "Nobody had digitised wholesale tailoring supply locally, so the searches existed with almost nothing good answering them. I built pages around what buyers actually type — material, quantity, locality — rather than around what the business wanted to say about itself.",
      "An 8.1% click-through rate at position 4 means the titles and descriptions are doing their job. Most sites at that position sit nearer 3%: ranking is only half the work, and the snippet is the other half.",
      "Structured the site so each page owns one intent and none of them compete with each other, which is what keeps a small site from splitting its own authority.",
      "Set up Search Console as a domain property at launch, so the data covers every subdomain and protocol from day one instead of starting over later.",
    ],
    screenshots: ["/seo/gsc-tailormart.webp"],
    screenshotNote:
      "Search Console, three-month window to 28 Dec 2026. Cropped to the report — no account details in frame.",
  },
  {
    slug: "navedsayyed-me",
    site: "navedsayyed.me",
    url: "https://navedsayyed.me",
    period: "Oct – Dec 2026",
    headline: "Tripled clicks in three weeks by reading the data, not guessing",
    summary:
      "My own site, taken from barely indexed to ranking across a few hundred queries — mostly by fixing things that were quietly broken.",
    metrics: [
      { label: "Clicks", value: "164", note: "from 59" },
      { label: "Impressions", value: "13.2K", note: "from 5.3K" },
      { label: "Indexed pages", value: "19", note: "from 4" },
      { label: "Avg. position", value: "7.9" },
    ],
    work: [
      "The site's best page was ranking on page one and getting almost no clicks. The cause was the title: at 74 characters Google cut it mid-word, so the result rendered as a broken fragment nobody would click. Shortening it to 56 fixed the snippet.",
      "Seven project pages existed but had never been crawled — they weren't in the sitemap, so Google had no route to them. Adding them and requesting indexing put two at positions 1 and 2.",
      "Wrote a guide targeting a question with real search demand and very few honest answers. It became the site's top page within three weeks and now ranks across 207 related queries.",
      "Fixed the technical layer underneath: JSON-LD for people, articles and projects, generated sitemap and robots, per-page Open Graph cards, and cache headers that were stopping updated images from ever reaching visitors.",
    ],
    screenshots: ["/seo/gsc-navedsayyed.webp"],
    screenshotNote:
      "Search Console, three-month window to 28 Dec 2026. The step change in early December is the guide landing.",
  },
  {
    slug: "turndesk-in",
    site: "turndesk.in",
    url: "https://www.turndesk.in",
    period: "Oct – Dec 2026",
    headline: "A two-month-old domain climbing in a crowded category",
    summary:
      "Search strategy for a product launched against established competitors, built into the site from day one rather than retrofitted.",
    metrics: [
      { label: "Clicks", value: "74" },
      { label: "Impressions", value: "1.01K" },
      { label: "CTR", value: "7.3%" },
      { label: "Avg. position", value: "11.6" },
    ],
    work: [
      "Mapped the keywords before writing a page, then gave each one a single page that owns it — so the site never competes with itself. Long-tail clinic searches first, ahead of the broad commercial terms every vendor fights over.",
      "Shipped fourteen pages against that map: one per clinic type, plus guides answering what buyers search before they shortlist anything.",
      "Set the technical side up at launch — canonical domain, generated sitemap, structured data, and a redirect plan carrying the previous domain's history across.",
      "A 7.3% CTR while still averaging position 11.6 means the snippets earn clicks from the bottom of page one. The ranking is the part still to win, and that comes from off-page work, not more pages.",
    ],
    screenshots: ["/seo/gsc-turndesk.webp"],
    screenshotNote:
      "Search Console, three-month window to 28 Dec 2026. The domain was about two months old at the time.",
  },
];
