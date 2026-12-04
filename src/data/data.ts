import {
  Landmark,
  Testimonial,
  NewsItem,
  Service,
  Facility,
  Room,
} from "../types";

// ============================================================
// HOMEPAGE MOCK DATA
// All content preserved from original, structured for API integration
// ============================================================

import logo from "@/assets/logo.png";
import footerLogo from "@/assets/light-logo.png";
import favicon from "@/assets/favicon.png";
import { site, contact, address, SITE_URL } from "@/config/site";

export const metaData = {
  // ---------------------------------------------------------------------------
  // SITE IDENTITY
  // DB columns: sitetitle, sitename
  // meta_tags.php: $config->sitetitle, $config->sitename
  // ---------------------------------------------------------------------------

  /** Full site title used in <title> tags. */
  sitetitle: site.title,

  /** Short brand name used in breadcrumbs, footers. */
  sitename: site.shortName,

  /** Full URL to the logo image (used in Schema.org + Navbar). */
  logo_upload: logo.src,

  /** Full URL to favicon image. */
  favicon: favicon.src,

  // ---------------------------------------------------------------------------
  // GLOBAL SEO
  // ---------------------------------------------------------------------------

  /** Default homepage <title>. */
  meta_title: site.title,

  /** Comma-separated keywords for <meta name="keywords">. */
  site_keywords: site.keywords,

  /** Default meta description for all pages. */
  site_description: site.description,

  /** Canonical base URL injected as <link rel="canonical">. */
  canonical_url: SITE_URL,

  // ---------------------------------------------------------------------------
  // PER-PAGE META TITLES
  // These override the global title on specific static pages.
  // Set per page in the CMS.  Mirrors meta_tags.php className_metatags() logic.
  // DB columns: gallery_meta_title, contact_meta_title, about_meta_title,
  //             events_meta_title, restaurant_meta_title
  // ---------------------------------------------------------------------------

  /** <title> for /gallery page. */
  gallery_meta_title: "Gallery - Dakali Industrial Marketing Pvt. Ltd.",

  /** <title> for /contact page. */
  contact_meta_title: "Contact Us - Dakali Industrial Marketing Pvt. Ltd.",

  /** <title> for /about page. */
  about_meta_title: "About - Dakali Industrial Marketing Pvt. Ltd.",

  /** <title> for /programs page. */
  programs_meta_title: "Products - Dakali Industrial Marketing Pvt. Ltd.",

  // ---------------------------------------------------------------------------
  // SOCIAL SHARING — OG & TWITTER
  // meta_tags.php: <meta property="og:image"> and <meta property="twitter:image">
  // DB columns: fb_upload, twitter_upload
  // These are image filenames stored server-side; the PHP prepends IMAGE_PATH.
  // Your API should return FULL URLs.
  // ---------------------------------------------------------------------------

  /** Full URL to the Open Graph image (shown when shared on Facebook, WhatsApp, LinkedIn).
   *  Recommended size: 1200×630 px
   *  DB column: fb_upload
   *  meta_tags.php: IMAGE_PATH . "preference/" . $config->fb_upload */
  fb_upload: "",

  /** Full URL to the Twitter card image (shown when shared on Twitter/X).
   *  Recommended size: 1200×628 px
   *  DB column: twitter_upload
   *  meta_tags.php: IMAGE_PATH . "preference/" . $config->twitter_upload */
  twitter_upload: "",

  // ---------------------------------------------------------------------------
  // GOOGLE ANALYTICS
  // meta_tags.php: $analytic block — injects gtag.js script into <head>
  // DB column: google_anlytics  (note: typo in DB, 'anlytics' not 'analytics')
  // Your API should expose it as: google_analytics_code
  // layout.tsx reads: siteRegulars?.google_analytics_code
  // ---------------------------------------------------------------------------

  /** Google Analytics measurement ID.  Format: "G-XXXXXXXXXX"
   *  Leave empty string "" or omit to disable GA injection entirely.
   *  DB column: google_anlytics  →  API key: google_analytics_code */
  google_analytics_code: "", // e.g. "G-ABC123XYZ9"

  // ---------------------------------------------------------------------------
  // SCHEMA.ORG JSON-LD   (structured data for Google rich results)
  // meta_tags.php: $schema block — always injected as <script type="application/ld+json">
  // The base Organisation schema is auto-generated in layout.tsx.
  // schema_code adds EXTRA fields after the publisher node.
  // DB column: schema_code
  // ---------------------------------------------------------------------------

  /** Extra raw JSON string appended inside the Schema.org object.
   *  Example: extra @type fields, contactPoint, address, openingHoursSpecification
   *  meta_tags.php: $schema .= "," . $config->schema_code
   *  Leave empty string "" if no extra schema needed. */
  schema_code: "", // e.g. '"contactPoint":{"@type":"ContactPoint","telephone":"+977-1-5340944","contactType":"customer service"}'

  // ---------------------------------------------------------------------------
  // CUSTOM <head> INJECTION
  // meta_tags.php: $seoSources .= $config->headers
  // DB column: headers
  // This is raw HTML injected verbatim into <head>.
  // Useful for: third-party scripts, verification tags, custom CSS links.
  // layout.tsx: dangerouslySetInnerHTML={{ __html: siteRegulars.headers }}
  // ---------------------------------------------------------------------------

  /** Raw HTML string injected into <head> on every page.
   *  Examples: Google Search Console verification, Hotjar, Crisp chat, etc.
   *  DB column: headers
   *  Leave empty string "" if nothing to inject. */
  headers: "", // e.g. '<meta name="google-site-verification" content="XXXXX">'
  // ---------------------------------------------------------------------------
  // CONTACT & LOCATION  (used by Footer, ContactComponent, Navbar)
  // ---------------------------------------------------------------------------

  /** Google Maps embed URL */
  location_map:
    "https://www.google.com/maps?q=Teku%2C%20Kathmandu%2C%20Nepal&output=embed",

  /** Google Maps directions URL */
  location_url: address.mapUrl,

  /** Primary email address */
  email_address: contact.email,

  /** Secondary email address (if any) */
  email_address_2: "",

  /** Physical / fiscal address */
  fiscal_address: address.full,

  /** Primary phone number */
  contact_info: contact.phone,

  /** WhatsApp number (may differ from contact_info) */
  whatsapp_a: contact.phone,

  // ---------------------------------------------------------------------------
  // CMS UPLOADED IMAGES  (used in various page sections)
  // ---------------------------------------------------------------------------

  /** Gallery section hero image */
  gallery_upload: "",

  /** Contact section background image */
  contact_upload: "",

  /** Online booking engine URL */
  booking_code: "",
};


export const HERO_DATA = {
  headline: "Your Partner in Industrial Excellence",
  subheadline: "Industrial raw materials, Nepal. Since 2058 BS",
  tagline:
    "Connecting global chemical manufacturers with Nepali industries through quality raw materials, reliable supply, and trusted partnerships.",
  videoSrc: "/video/hero.webm",
  scrollText: "Explore Products",
};

export const ABOUT_DATA = {
  label: "About Dakali",
  title: "Supporting Nepal's Industries with Reliable Solutions.",
  paragraphs: [
    "Dakali Industrial Marketing Pvt. Ltd. is a trusted supplier of industrial raw materials in Nepal, sourcing from established international suppliers.",

    "We focus on reliable supply, technical guidance, and tailored solutions that help our clients improve production — with a commitment to long-term client success.",

    "With a main office in Teku, a valley warehouse in Bhaisepati and a central warehouse in Bharatpur, we deliver dyes, auxiliaries, pigments, chemicals and enzymes to industries across Nepal.",
  ],
  phone: contact.phoneE164,
  phoneLabel: "Inquiry Now",
  image: "/images/placeholder-about.webp",
  badge: "• Dyes • Auxiliaries • Pigments • Chemicals • Enzymes",
  stats: [
    { value: "550+", label: "Raw Material Products" },
    { value: "25+", label: "Years of Trusted Supply" },
    { value: "3", label: "Supply Hubs" },
  ],
};

export const ROOMS_DATA = {
  label: "Products & Business Fields",
  title: "Industrial Raw Materials",
  description:
    "200+ dyes, 180+ auxiliaries, 100+ pigments, 50+ chemicals and 25+ enzymes, supplied to textile, paper, paint, food, plastic, cosmetic, pharmaceutical and construction industries.",
  link: "/rooms",
  features: ["Dyes", "Auxiliaries", "Pigments", "Chemicals", "Enzymes"],
};

export const FACILITIES_HEADER = {
  label: "Live Portfolio",
  title: "What We Supply",
};

export const DINE_DATA = {
  label: "Global Partnerships",
  title:
    "Working with Clariant, Indofil, Atul, Sohan, The Catalysts Group, India Glycols, CHT Group and Jay Chemical Industries",
  link: "/about-us",
  linkText: "More about Dakali",
  image: "/images/placeholder-dine.webp",
};

export const SERVICES_HEADER = {
  label: "A Reliable Partner for Your Production Needs",
  title: "Why Dakali",
};

export const OFFERS_HEADER = {
  label: "Get a Quote",
  title: "Send Your Requirements",
};

export const LANDMARKS_HEADER = {
  label: "Contact & Supply Hubs",
  title: "Our Locations",
};

export const TESTIMONIALS_HEADER = {
  label: "Industries Served",
  title: "Supporting a Wide Range of Industries",
};

export const NEWS_HEADER = {
  label: "Why Dakali",
  title: "Built on Trust",
};

// ============================================================
// EXISTING DATA ARRAYS — same shapes, Dakali content
// ============================================================

const mapEmbed = (q: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

export const LANDMARKS: Landmark[] = [
  {
    id: "teku-office",
    tab: "Teku Office",
    title: "Teku — Main Office",
    subtitle: "Head Office, Kathmandu",
    content:
      "102, Nakyo Gali, Teku, Kathmandu-12, Nepal. Phone: +977 1 5340944. Email: info@dakali.com.np.",
    distance: "Main office",
    map_url: mapEmbed("Teku, Kathmandu, Nepal"),
  },
  {
    id: "bhaisepati-warehouse",
    tab: "Bhaisepati Warehouse",
    title: "Bhaisepati — Valley Warehouse",
    subtitle: "Dispatch for the Kathmandu Valley",
    content:
      "Ward No. 25, Bhaisepati, Lalitpur. On-time dispatch of raw materials to industries in and around the valley.",
    distance: "Valley warehouse",
    map_url: mapEmbed("Bhaisepati, Lalitpur, Nepal"),
  },
  {
    id: "bharatpur-warehouse",
    tab: "Bharatpur Warehouse",
    title: "Bharatpur — Central Warehouse",
    subtitle: "Dispatch for Central & Western Nepal",
    content:
      "Ward No. 16, Bharatpur, Chitwan. Our central warehouse keeps supply moving to industries outside the valley.",
    distance: "Central warehouse",
    map_url: mapEmbed("Bharatpur, Chitwan, Nepal"),
  },
];

// Sourced from the "Industries Served" section of the Dakali site — no invented reviews.
export const TESTIMONIALS: Testimonial[] = [
  {
    title: "Textile, Garment, Carpet & Pashmina",
    content:
      "Dyes, auxiliaries, chemicals and enzymes for textile, garment, carpet and pashmina production.",
    author: "Dakali Industrial",
    source: "Industries Served",
  },
  {
    title: "Craft Papers",
    content: "Raw materials supporting craft paper manufacturing.",
    author: "Dakali Industrial",
    source: "Industries Served",
  },
  {
    title: "Paints & Coatings",
    content: "Pigments and chemicals for paints and coatings.",
    author: "Dakali Industrial",
    source: "Industries Served",
  },
  {
    title: "Soap, Detergent & Home Care",
    content: "Enzymes, chemicals and pigments for soap, detergent and home-care products.",
    author: "Dakali Industrial",
    source: "Industries Served",
  },
  {
    title: "Food & Beverage",
    content: "Raw materials for food and beverage production, including breweries.",
    author: "Dakali Industrial",
    source: "Industries Served",
  },
  {
    title: "Plastic, Cosmetics, Pharma & Construction",
    content:
      "Plastic & polymer, cosmetics & personal care, pharmaceutical & healthcare and construction industries.",
    author: "Dakali Industrial",
    source: "Industries Served",
  },
];

export const NEWS: NewsItem[] = [
  {
    category: "Technical",
    date: "Since 2058 BS",
    title: "Technical Expertise",
    desc: "Help choosing and applying the right grade.",
    image: "/images/placeholder-news-1.webp",
    link: "/contact-us",
  },
  {
    category: "Delivery",
    date: "Since 2058 BS",
    title: "On-time Delivery",
    desc: "Dispatch from warehouses in Bhaisepati (Lalitpur) and Bharatpur (Chitwan).",
    image: "/images/placeholder-news-2.webp",
    link: "/contact-us",
  },
  {
    category: "Compliance",
    date: "Since 2058 BS",
    title: "Compliant Materials",
    desc: "Internationally compliant raw materials from established global suppliers.",
    image: "/images/placeholder-news-3.webp",
    link: "/contact-us",
  },
];

export const SERVICES: Service[] = [
  {
    title: "Technical Expertise",
    desc: "Help choosing and applying the right grade for your process.",
    link: "/service/technical-expertise",
    image: "/images/placeholder-service-1.webp",
  },
  {
    title: "On-time Delivery",
    desc: "Dispatch from our warehouses in Bhaisepati (Lalitpur) and Bharatpur (Chitwan).",
    link: "/service/on-time-delivery",
    image: "/images/placeholder-service-2.webp",
  },
  {
    title: "Customer-centric Solutions",
    desc: "Recommendations based on your products and processes, with a focus on long-term client success.",
    link: "/service/customer-centric-solutions",
    image: "/images/placeholder-service-3.webp",
  },
  {
    title: "Compliant Materials",
    desc: "Internationally compliant raw materials from established global suppliers.",
    link: "/service/compliant-materials",
    image: "/images/placeholder-service-4.webp",
  },
  {
    title: "Global Partnerships",
    desc: "Clariant, Indofil, Atul, Sohan, The Catalysts Group, India Glycols, CHT Group and Jay Chemical Industries.",
    link: "/service/global-partnerships",
    image: "/images/placeholder-service-5.webp",
  },
  {
    title: "Send Your Requirements",
    desc: "Tell us your industry and requirement and our team will get back to you.",
    link: "/contact-us",
    image: "/images/placeholder-service-6.webp",
  },
];

export const FACILITIES: Facility[] = [
  {
    title: "200+ Dyes",
    desc: "A wide range of dyes for textile, carpet, pashmina, paper and more.",
    icon: "/images/placeholder-icon.png",
  },
  {
    title: "180+ Auxiliaries",
    desc: "Process auxiliaries that help improve production quality and consistency.",
    icon: "/images/placeholder-icon.png",
  },
  {
    title: "100+ Pigments",
    desc: "Pigments for paints, coatings, plastics and more.",
    icon: "/images/placeholder-icon.png",
  },
  {
    title: "50+ Chemicals",
    desc: "Industrial chemicals sourced from established international suppliers.",
    icon: "/images/placeholder-icon.png",
  },
  {
    title: "25+ Enzymes",
    desc: "Enzymes for textile, home care, food and beverage applications.",
    icon: "/images/placeholder-icon.png",
  },
  {
    title: "Teku Head Office",
    desc: "102, Nakyo Gali, Teku, Kathmandu-12.",
    icon: "/images/placeholder-icon.png",
  },
  {
    title: "Bhaisepati Warehouse",
    desc: "Ward No. 25, Bhaisepati, Lalitpur — valley warehouse.",
    icon: "/images/placeholder-icon.png",
  },
  {
    title: "Bharatpur Warehouse",
    desc: "Ward No. 16, Bharatpur, Chitwan — central warehouse.",
    icon: "/images/placeholder-icon.png",
  },
];

export const ROOM_INCLUDES = [
  "Technical guidance on grade selection",
  "Internationally compliant materials",
  "Dispatch from valley and central warehouses",
  "Recommendations tailored to your process",
];

export const ROOM_EXCLUDES: string[] = [];

// TODO: temporary static fallback until the CMS exposes a per-item `amenities`
// field — RoomPage falls back to this only when the CMS item has none.
export const ROOM_AMENITIES_FALLBACK = [
  {
    group_title: "Product Range",
    items: [
      { title: "Dyes" },
      { title: "Auxiliaries" },
      { title: "Pigments" },
      { title: "Chemicals" },
      { title: "Enzymes" },
    ],
  },
];

// TODO: temporary static fallback shown on /dining-bar and /meeting-events until
// the CMS has real `subpackage` entries. Shaped like real subpackage items so
// the listing/detail components don't need to special-case dummy vs. CMS data.
export const DUMMY_DINING_OUTLETS = [
  {
    id: "dummy-dyes",
    slug: "dyes",
    title: "Dyes",
    sub_title: "200+ dyes for textile, carpet, pashmina and paper.",
    description:
      "<p>A broad dye portfolio sourced from established international suppliers, with technical help choosing the right grade for your process.</p>",
    gallery_images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
        title: "Dyes",
      },
    ],
    amenities: [],
  },
  {
    id: "dummy-auxiliaries",
    slug: "auxiliaries",
    title: "Auxiliaries",
    sub_title: "180+ auxiliaries to improve production.",
    description:
      "<p>Process auxiliaries supplied with technical guidance and tailored recommendations for your products and processes.</p>",
    gallery_images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1613066697157-e8345495b665?q=80&w=1600&auto=format&fit=crop",
        title: "Auxiliaries",
      },
    ],
    amenities: [],
  },
  {
    id: "dummy-pigments",
    slug: "pigments",
    title: "Pigments",
    sub_title: "100+ pigments for paints, coatings and plastics.",
    description:
      "<p>Internationally compliant pigments from established global suppliers.</p>",
    gallery_images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1504963642567-227b3bbd79de?q=80&w=1600&auto=format&fit=crop",
        title: "Pigments",
      },
    ],
    amenities: [],
  },
];

export const DUMMY_EVENT_VENUES = [
  {
    id: "dummy-teku-office",
    slug: "teku-office",
    title: "Teku — Main Office",
    sub_title: "102, Nakyo Gali, Teku, Kathmandu-12.",
    description:
      "<p>Our head office in Kathmandu. Phone: +977 1 5340944. Email: info@dakali.com.np.</p>",
    gallery_images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1675247488725-22d1b78e75db?q=80&w=1600&auto=format&fit=crop",
        title: "Teku Office",
      },
    ],
    amenities: [],
    size: "—",
    u_shape: "—",
    class_room_style: "—",
    theater: "—",
    round_table: "—",
  },
  {
    id: "dummy-bhaisepati-warehouse",
    slug: "bhaisepati-warehouse",
    title: "Bhaisepati — Valley Warehouse",
    sub_title: "Ward No. 25, Bhaisepati, Lalitpur.",
    description:
      "<p>Our valley warehouse for on-time dispatch across the Kathmandu Valley.</p>",
    gallery_images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1505845753232-f74a87b62db6?q=80&w=1600&auto=format&fit=crop",
        title: "Bhaisepati Warehouse",
      },
    ],
    amenities: [],
    size: "—",
    u_shape: "—",
    class_room_style: "—",
    theater: "—",
    round_table: "—",
  },
  {
    id: "dummy-bharatpur-warehouse",
    slug: "bharatpur-warehouse",
    title: "Bharatpur — Central Warehouse",
    sub_title: "Ward No. 16, Bharatpur, Chitwan.",
    description:
      "<p>Our central warehouse for supply to industries outside the valley.</p>",
    gallery_images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1758403037080-39e759895454?q=80&w=1600&auto=format&fit=crop",
        title: "Bharatpur Warehouse",
      },
    ],
    amenities: [],
    size: "—",
    u_shape: "—",
    class_room_style: "—",
    theater: "—",
    round_table: "—",
  },
];

export const ROOM_POLICIES = [
  { label: "Head Office", value: "102, Nakyo Gali, Teku, Kathmandu-12, Nepal" },
  {
    label: "Warehouses",
    value: "Ward No. 25, Bhaisepati, Lalitpur; Ward No. 16, Bharatpur, Chitwan",
  },
  { label: "Phone", value: "+977 1 5340944" },
  { label: "Email", value: "info@dakali.com.np" },
  { label: "Established", value: "Since 2058 BS" },
];

export const ROOM_FAQS = [
  {
    question: "What products does Dakali supply?",
    answer:
      "Industrial raw materials: 200+ dyes, 180+ auxiliaries, 100+ pigments, 50+ chemicals and 25+ enzymes — over 550 products in total.",
  },
  {
    question: "Which industries do you serve?",
    answer:
      "Textile, garment, carpet & pashmina; craft papers; paints & coatings; soap, detergent & home care; food & beverage; plastic & polymer; cosmetics & personal care; pharmaceutical & healthcare; and construction.",
  },
  {
    question: "Where do you dispatch from?",
    answer:
      "From our warehouses in Bhaisepati (Lalitpur) and Bharatpur (Chitwan), with our main office in Teku, Kathmandu.",
  },
  {
    question: "Who are your global partners?",
    answer:
      "Clariant, Indofil, Atul, Sohan, The Catalysts Group, India Glycols, CHT Group and Jay Chemical Industries.",
  },
  {
    question: "How can I send a requirement?",
    answer:
      "Use the inquiry form on our contact page, call +977 1 5340944, or email info@dakali.com.np.",
  },
];

export const ROOMS: Room[] = [
  {
    images: [
      "/images/placeholder-room-1.webp",
      "/images/placeholder-room-2.webp",
      "/images/placeholder-room-3.webp",
      "/images/placeholder-room-4.webp",
      "/images/placeholder-room-5.webp",
    ],
  },
];

// Routes unchanged (existing pages); only labels are Dakali's.
export const menuData = [
  {
    id: "about-us",
    title: "About Us",
    link: "/about-us",
  },
  {
    id: "rooms",
    title: "Products & Business Fields",
    link: "/rooms",
  },
  {
    id: "facilities",
    title: "What We Supply",
    link: "/facilities",
  },
  {
    id: "gallery",
    title: "Gallery",
    link: "/gallery",
  },
  {
    id: "contact-us",
    title: "Contact & Supply Hubs",
    link: "/contact-us",
  },
];

/** Site-wide CSS scoped to `.cms-content`, injected once in <head> (see layout.tsx).
 *  DB column: custom_css (not live yet — API should expose it next to `headers`
 *  on the `siteregulars` endpoint, e.g. { "css": "..." }). */
export const CMS_CSS_INJECT = {
  css: ".test-btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 0.75rem;\r\n  padding: 1rem 2.5rem;\r\n  border: 1px solid var(--luxury-gold);\r\n  color: var(--luxury-gold);\r\n  font-size: 0.75rem;\r\n  letter-spacing: 0.25em;\r\n  text-transform: uppercase;\r\n}",
};
