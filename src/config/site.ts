/**
 * ============================================================================
 *  SITE CONFIG — the single source of truth for this property's identity.
 * ============================================================================
 */

export const SITE_URL =
  // process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://hoteldiamond.vercel.app/"
  ).replace(/\/$/, "");

/** Core brand identity. */
export const site = {
  name: "Dakali Industrial Marketing Pvt. Ltd.",
  shortName: "Dakali Industrial",
  title: "Dakali Industrial Marketing Pvt. Ltd. | Industrial Raw Materials, Nepal",
  description:
    "Dakali Industrial Marketing connects global chemical manufacturers with Nepali industries through quality raw materials — dyes, auxiliaries, pigments, chemicals and enzymes — reliable supply and trusted partnerships. Since 2058 BS.",
  keywords:
    "Dakali Industrial Marketing, industrial raw materials Nepal, dyes, auxiliaries, pigments, chemicals, enzymes, chemical supplier Kathmandu, textile chemicals Nepal",
  locale: "en",
  schemaType: ["Organization", "LocalBusiness"] as readonly string[],
} as const;

/** Contact channels. */
export const contact = {
  phone: "+977 1 5340944",
  phoneE164: "+97715340944",
  whatsapp: "+97715340944",
  email: "info@dakali.com.np",
} as const;

/** Physical location. */
export const address = {
  street: "102, Nakyo Gali, Teku",
  locality: "Kathmandu-12",
  region: "Bagmati Province",
  postalCode: "44600",
  country: "NP",
  full: "102, Nakyo Gali, Teku, Kathmandu-12, Nepal",
  geo: { latitude: 27.6958, longitude: 85.3017 }, // approximate Teku coords
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Teku+Kathmandu",
} as const;

/** Operational facts. */
export const business = {
  priceRange: "$$",
  currency: "NPR",
  starRating: 4,
  checkinTime: "14:00",
  checkoutTime: "12:00",
  numberOfRooms: 95,
  languages: ["English", "Nepali"],
  amenities: [
    "Swimming Pool",
    "Fitness Center",
    "Sauna & Steam",
    "Free WiFi",
    "Restaurant",
    "Coffee Shop",
    "Parking",
    "24-Hour Front Desk",
  ],
  aggregateRating: {
    ratingValue: "4.5",
    reviewCount: "150",
    bestRating: "5",
    worstRating: "1",
  },
} as const;

/** Booking + social links. */
export const links = {
  booking:
    "https://www.mayurstay.com/parklandhotel/result.php?hotel_code=OGUhbL7",
  social: [] as string[],
} as const;

/**
 * Routes whose top banner has a background image/dark hero (navbar stays
 * light/transparent until scroll). Add a route here — e.g. "/about-us" —
 * whenever it grows a hero banner; anything not listed defaults to the
 * plain-white treatment (navbar text/icons black from the start), like
 * "/contact-us" which uses BreadcrumbNoBanner.
 * A listed path also matches its own sub-routes, so "/offers" covers
 * "/offers/summer-sale" too.
 */

/** CMS category IDs. */
export const CATEGORY_IDS = {
  rooms: "1",
  events: "3",
  restaurant: "2",
} as const;
