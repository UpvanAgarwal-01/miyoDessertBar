// What's fresh at the bar: MIYO's limited drops and weekly specials, as announced on @miyodessertbar.
//
// To add a drop: put its photo in public/drops/ (WebP, about 800px wide) and add an entry below.
// Dates are in Mumbai time, written YYYY-MM-DD. A drop shows from `from` until the end of `until`;
// leave `until` out for drops with no end date announced ("this season", "from 30th November onwards").
// The first live drop marked `featured` gets the big spot; the rest are pinned beside it.

export type Drop = {
  id: string;
  /** Short label over the title, e.g. "New at the bar" */
  kicker: string;
  title: string;
  blurb: string;
  /** What's in it, shown as a short list */
  items?: string[];
  /** Items to call out as brand new within the list */
  newItems?: string[];
  image: string;
  imageAlt: string;
  /** Width / height of the image, so the card reserves the right space */
  aspect: number;
  from: string;
  until?: string;
  featured?: boolean;
  /** The Instagram post announcing it */
  post: string;
};

export const DROPS: Drop[] = [
  {
    id: "hot-chocolate",
    kicker: "New at the bar",
    title: "Hot chocolate, the MIYO way",
    blurb: "Mumbai's first make-your-own hot chocolate. Pour it, then load it up like a cup of soft serve.",
    items: ["Marshmallow fluff", "Mini croissants", "Chocolate cigars", "Cookie dough"],
    image: "/drops/hot-chocolate.webp",
    imageAlt: "Three MIYO cups of hot chocolate, one topped with a MIYO wafer",
    aspect: 4 / 3,
    from: "2026-11-30",
    featured: true,
    post: "https://www.instagram.com/miyodessertbar/reel/DgSYfzxN9We/",
  },
  {
    id: "strawberry-drop",
    kicker: "Season special",
    title: "The strawberry drop",
    blurb: "Strawberry season is here, and it's all over the bar.",
    items: ["Strawberry crunch cake", "Strawberry tiramisu", "Strawberry compote", "Fresh strawberries", "Strawberry boba"],
    image: "/drops/strawberry-is-here.webp",
    imageAlt: "Strawberry is here at the dessert bar",
    aspect: 4 / 5,
    from: "2026-11-23",
    post: "https://www.instagram.com/miyodessertbar/p/DgFmlhxDb9e/",
  },
  {
    id: "gelatos-30-nov",
    kicker: "This week's soft serve",
    title: "Two new gelatos",
    blurb: "On the machines this week, next to the regulars.",
    items: ["Strawberry", "Citrus cold brew", "Fior di latte", "Cookie butter", "Rocher", "Belgian chocolate"],
    newItems: ["Strawberry", "Citrus cold brew"],
    image: "/drops/gelatos-30-nov.webp",
    imageAlt: "This week's six soft gelato flavours, with strawberry and citrus cold brew marked as new drops",
    aspect: 4 / 5,
    from: "2026-11-30",
    until: "2026-12-06",
    post: "https://www.instagram.com/miyodessertbar/p/DgXz3F4jXJq/",
  },
];

/** Today's date in Mumbai, as YYYY-MM-DD */
export function mumbaiToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

export const isLive = (drop: Drop, today: string) => drop.from <= today && (!drop.until || today <= drop.until);

/**
 * The drops to pin up today, featured first. If nothing is live (between announcements),
 * fall back to the most recent ones so the wall is never bare.
 */
export function dropsFor(today: string) {
  const live = DROPS.filter((d) => isLive(d, today));
  const list = live.length > 0 ? live : [...DROPS].filter((d) => d.from <= today).sort((a, b) => b.from.localeCompare(a.from)).slice(0, 3);
  const featured = list.find((d) => d.featured) ?? list[0];
  return { featured, others: list.filter((d) => d !== featured), live: live.length > 0 };
}

/** "30 Nov" style dates for the cards */
export function shortDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}
