// ─────────────────────────────────────────────────────────────
// PROJECTS — every image is a replaceable placeholder.
//
// To add a real image: put the file in /public/work/<project>/ and set `src`
// on that item, e.g. src: "/work/safesafar/onboarding.jpg".
// Until `src` is set, a labelled placeholder is shown in its place.
// ─────────────────────────────────────────────────────────────

export type Frame = "phone" | "desktop" | "tablet" | "print" | "wide" | "square";

export type Shot = {
  label: string; // what the image shows
  frame: Frame; // shape of the placeholder
  src?: string; // set this to show your real image
  suggested?: string; // suggested file path
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  categories: string[];
  short: string;
  description: string[];
  contributionsTitle: string;
  contributions: string[];
  focus: string;
  /** Background of the cover card when no cover image is set. */
  tone: "dark" | "lime" | "paper" | "white";
  cover: Shot;
  gallery: Shot[];
};

export const projects: Project[] = [
  {
    slug: "safesafar",
    index: "01",
    title: "SafeSafar",
    categories: ["UI/UX Design", "Mobile Application", "Website Redesign"],
    short: "A safety-focused carpooling platform: a full driver app experience and an improved digital journey.",
    description: [
      "SafeSafar is a safety-focused carpooling and shared mobility platform designed to make shared journeys smarter, safer, and more convenient.",
      "My work focused on designing a comprehensive driver application experience and improving the overall digital journey.",
    ],
    contributionsTitle: "Key contributions",
    contributions: [
      "Driver onboarding",
      "Vehicle selection and verification",
      "Driver dashboard",
      "Ride creation and management",
      "Passenger booking management",
      "Ride details and passenger information",
      "QR-based payment experience",
      "Driver earnings and withdrawal",
      "Notifications and settings",
      "Safety-focused user experience",
      "Terms & Conditions and Privacy Policy screens",
    ],
    focus: "Creating a trustworthy, accessible, and user-friendly mobility experience.",
    tone: "dark",
    cover: { label: "SafeSafar — app & website overview", frame: "wide", suggested: "/work/safesafar/cover.jpg" },
    gallery: [
      { label: "Driver onboarding", frame: "phone", suggested: "/work/safesafar/onboarding.jpg" },
      { label: "Vehicle selection & verification", frame: "phone", suggested: "/work/safesafar/vehicle.jpg" },
      { label: "Driver dashboard", frame: "phone", suggested: "/work/safesafar/dashboard.jpg" },
      { label: "Ride creation & management", frame: "phone", suggested: "/work/safesafar/rides.jpg" },
      { label: "Passenger bookings", frame: "phone", suggested: "/work/safesafar/bookings.jpg" },
      { label: "QR-based payment", frame: "phone", suggested: "/work/safesafar/payment.jpg" },
      { label: "Earnings & withdrawal", frame: "phone", suggested: "/work/safesafar/earnings.jpg" },
      { label: "Notifications & settings", frame: "phone", suggested: "/work/safesafar/settings.jpg" },
      { label: "Website preview", frame: "desktop", suggested: "/work/safesafar/website.jpg" },
    ],
  },
  {
    slug: "krisha-organic",
    index: "02",
    title: "Krisha Organic",
    categories: ["Branding", "Graphic Design", "Product Catalog"],
    short: "An organic product catalog with a natural, premium and professional visual identity.",
    description: [
      "Krisha Organic is an organic product catalog design project focused on creating a natural, premium, and professional visual identity.",
    ],
    contributionsTitle: "My work includes",
    contributions: [
      "Catalog cover design",
      "Product presentation",
      "Product category layouts",
      "Typography",
      "Organic-themed graphic elements",
      "Product packaging mockups",
      "Brand-oriented visual composition",
    ],
    focus: "Communicating the value of organic products through a clean and premium visual language.",
    tone: "paper",
    cover: { label: "Krisha Organic — catalog mockup", frame: "wide", suggested: "/work/krisha/cover.jpg" },
    gallery: [
      { label: "Catalog cover", frame: "print", suggested: "/work/krisha/catalog-cover.jpg" },
      { label: "Product category spread", frame: "wide", suggested: "/work/krisha/spread.jpg" },
      { label: "Product packaging", frame: "square", suggested: "/work/krisha/packaging.jpg" },
      { label: "Product presentation", frame: "print", suggested: "/work/krisha/products.jpg" },
      { label: "Editorial layout", frame: "wide", suggested: "/work/krisha/editorial.jpg" },
    ],
  },
  {
    slug: "graphic-design-collection",
    index: "03",
    title: "Graphic Design Collection",
    categories: ["Graphic Design", "Print Design", "Marketing"],
    short: "Posters, invitations, brochures, catalogs and social creatives built on typography and composition.",
    description: [
      "A collection of print and marketing work: promotional posters, invitation cards, brochures, product catalogs, social media creatives, advertising designs and print layouts.",
    ],
    contributionsTitle: "Includes",
    contributions: [
      "Promotional posters",
      "Invitation cards",
      "Brochures",
      "Product catalogs",
      "Social media creatives",
      "Advertising designs",
      "Print layouts",
    ],
    focus: "Creating visually engaging communication through typography, colors, composition, and creativity.",
    tone: "lime",
    cover: { label: "Graphic design collection", frame: "wide", suggested: "/work/graphic/cover.jpg" },
    gallery: [
      { label: "Promotional poster", frame: "print", suggested: "/work/graphic/poster.jpg" },
      { label: "Invitation card", frame: "square", suggested: "/work/graphic/invitation.jpg" },
      { label: "Brochure", frame: "wide", suggested: "/work/graphic/brochure.jpg" },
      { label: "Social media creative", frame: "square", suggested: "/work/graphic/social.jpg" },
      { label: "Advertising design", frame: "print", suggested: "/work/graphic/ad.jpg" },
      { label: "Print layout", frame: "wide", suggested: "/work/graphic/print.jpg" },
    ],
  },
  {
    slug: "web-design",
    index: "04",
    title: "Web Design",
    categories: ["Web Design", "Landing Pages", "Responsive Design"],
    short: "Website layouts, landing pages and responsive interfaces for modern web experiences.",
    description: [
      "Website layouts, landing pages and individual website sections, designed to work across desktop, tablet and mobile.",
    ],
    contributionsTitle: "Showcase",
    contributions: ["Website layouts", "Landing pages", "Website sections", "Responsive interfaces", "Modern web experiences"],
    focus: "Clear, responsive layouts that keep the same hierarchy and feel on every screen size.",
    tone: "white",
    cover: { label: "Web design — landing page", frame: "wide", suggested: "/work/web/cover.jpg" },
    gallery: [
      { label: "Landing page — desktop", frame: "desktop", suggested: "/work/web/landing.jpg" },
      { label: "Website section", frame: "desktop", suggested: "/work/web/section.jpg" },
      { label: "Tablet layout", frame: "tablet", suggested: "/work/web/tablet.jpg" },
      { label: "Mobile layout", frame: "phone", suggested: "/work/web/mobile.jpg" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// Pieces shown in the "Graphic Design Work" wall on the home page.
export const graphicWall: Shot[] = [
  { label: "Krisha Organic — catalog cover", frame: "print", suggested: "/work/krisha/catalog-cover.jpg" },
  { label: "Promotional poster", frame: "print", suggested: "/work/graphic/poster.jpg" },
  { label: "Social media creative", frame: "square", suggested: "/work/graphic/social.jpg" },
  { label: "Brochure", frame: "wide", suggested: "/work/graphic/brochure.jpg" },
  { label: "Invitation card", frame: "square", suggested: "/work/graphic/invitation.jpg" },
  { label: "Product packaging", frame: "square", suggested: "/work/krisha/packaging.jpg" },
  { label: "Advertising design", frame: "print", suggested: "/work/graphic/ad.jpg" },
  { label: "Print layout", frame: "wide", suggested: "/work/graphic/print.jpg" },
];
