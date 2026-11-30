/**
 * Engineering work: platforms, products and websites built by the EVEXA
 * team (English only; there is no approved Arabic copy yet, so these
 * pages and sections are shown on the English site only).
 * Descriptions follow the approved brief and the project sources; images
 * are real screenshots or the team's original project showcases.
 */

export type EngineeringFilter = "business-platforms" | "saas" | "ecommerce" | "web-mobile" | "digital-experiences";

export const ENGINEERING_FILTERS: { key: EngineeringFilter | "all"; label: string }[] = [
  { key: "all", label: "All Work" },
  { key: "business-platforms", label: "Business Platforms" },
  { key: "saas", label: "SaaS Products" },
  { key: "ecommerce", label: "E-commerce" },
  { key: "web-mobile", label: "Web & Mobile" },
  { key: "digital-experiences", label: "Digital Experiences" },
];

export interface EngineeringImage {
  src: string;
  alt: string;
  /** phone-shaped screenshot (shown narrower) */
  portrait?: boolean;
}

export interface EngineeringSection {
  title: string;
  text: string;
  /** "• " lines, under `pointsTitle` (default "What It Includes") */
  points?: string[];
  pointsTitle?: string;
  images?: EngineeringImage[];
}

export interface EngineeringProject {
  slug: string;
  name: string;
  /** detail-page and portfolio-card title */
  title: string;
  /** short category line for cards and the facts card */
  category: string;
  filters: EngineeringFilter[];
  /** portfolio-card description */
  description: string;
  tags: string[];
  /** detail page */
  intro: string;
  overview: string;
  capabilities: string[];
  /** extra sections (e.g. the parts of an ecosystem, technical approach) */
  sections?: EngineeringSection[];
  links: { label: string; href: string }[];
  cover: EngineeringImage;
  gallery: EngineeringImage[];
  /** false until the owner confirms the project details (page is not indexed) */
  verified: boolean;
  /** homepage "Selected Engineering Work" card, when featured there */
  home?: { title: string; description: string; tags: string[] };
}

const img = (slug: string, file: string, alt: string, portrait = false): EngineeringImage => ({
  src: `/images/engineering/${slug}/${file}.webp`,
  alt,
  portrait,
});

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    slug: "mr-price",
    name: "Mr Price",
    title: "Mr Price — B2B Commerce Ecosystem",
    category: "E-commerce · Business Platform · Mobile Apps",
    filters: ["ecommerce", "business-platforms", "web-mobile"],
    description:
      "A B2B commerce ecosystem serving pharmacies and wholesale buyers through connected web and mobile applications, supported by centralized commerce administration.",
    tags: ["B2B Commerce", "Business Platform", "Mobile Apps"],
    intro:
      "A B2B commerce ecosystem serving pharmacies and wholesale buyers through connected web and mobile applications, supported by centralized commerce administration.",
    overview:
      "Mr Price digitizes retail and wholesale ordering for personal care and beauty products. It serves pharmacies, pharmacy chains and large retail clients, replacing manual ordering with one connected experience across the web, iOS and Android. The web platform and the mobile apps share the same backend, so accounts, orders and wallets stay in sync wherever a customer orders from.",
    capabilities: [
      "Product Catalogs & Customer Accounts",
      "Pricing & Order Management",
      "Digital Wallets & Promotions",
      "Web, iOS & Android Applications",
      "Role-Based Administration",
    ],
    sections: [
      {
        title: "The Web Platform",
        text: "A bilingual storefront (Arabic and English) and an administration dashboard. Customers see pricing by client type; admin operators run day-to-day commerce, and super admins handle governance, reporting and configuration.",
        points: [
          "Product catalog, cart, wishlist and checkout",
          "Order tracking and invoice generation",
          "Product lifecycle and stock management",
          "Coupons, cashback rules and referral program",
          "Banner scheduling, reporting and audit logs",
        ],
        images: [
          img("mr-price", "storefront", "Mr Price web storefront home page"),
          img("mr-price", "checkout", "Mr Price checkout with delivery address and payment method"),
          img("mr-price", "dashboard", "Mr Price administration dashboard overview"),
          img("mr-price", "cashback", "Mr Price cashback rules engine in the admin dashboard"),
        ],
      },
      {
        title: "The Mobile Apps",
        text: "Native iOS and Android apps connected to the same backend as the web platform, built for quick daily ordering on the go.",
        points: [
          "Catalog browsing, cart and checkout",
          "Order placement and delivery tracking",
          "Wallet and invoice visibility",
          "Push notifications for order updates",
          "Shared account and order state with the web platform",
        ],
        images: [
          img("mr-price", "mobile", "Mr Price mobile app screens on iOS and Android"),
          img("mr-price", "app-screens", "Mr Price app onboarding, language choice and product screens"),
        ],
      },
      {
        title: "Technical Approach",
        text: "One shared backend serves both the web platform and the mobile apps.",
        pointsTitle: "Technology",
        points: [
          "Backend: Node.js with Express and TypeScript, PostgreSQL via Supabase, Drizzle ORM",
          "Web dashboard: React with Vite, Tailwind CSS and Redux Toolkit",
          "Mobile apps: Flutter, with Firebase Cloud Messaging for notifications",
          "Delivery: Codemagic CI/CD to Google Play and the App Store",
        ],
      },
    ],
    links: [
      { label: "Visit Website", href: "https://www.mrprice.app/welcome" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.mrprice.app" },
      { label: "App Store", href: "https://apps.apple.com/eg/app/mr-price/id6758919747" },
    ],
    cover: img("mr-price", "cover", "Mr Price web platform shown on a laptop and screens"),
    gallery: [],
    verified: true,
    home: {
      title: "Mr Price — B2B Commerce Platform",
      description:
        "A connected B2B commerce ecosystem for pharmacies and wholesale buyers, combining web and mobile ordering with centralized business operations.",
      tags: ["B2B Commerce", "Business Platform", "Mobile Apps"],
    },
  },
  {
    slug: "sugarforms",
    name: "SugarForms",
    title: "SugarForms — Visual Form Builder",
    category: "SaaS Product",
    filters: ["saas", "web-mobile"],
    description:
      "A SaaS platform for building forms visually, configuring validation, exporting type-safe code, and managing published forms.",
    tags: ["SaaS", "Developer Tools", "Cloud Platform"],
    intro:
      "A SaaS platform for building forms visually, configuring validation, exporting type-safe code, and managing published forms.",
    overview:
      "SugarForms lets developers design forms visually, set up their schema and validation, and export production-ready React and TypeScript code, with managed submissions available when a team prefers not to run its own backend. It is a software product developed by our team.",
    capabilities: [
      "Visual Form Builder",
      "Multi-Step Forms",
      "Schema & Validation Configuration",
      "React and TypeScript Code Export",
      "Managed Form Submissions",
      "Shared Workspaces",
    ],
    links: [{ label: "Visit Website", href: "https://sugarforms.com/" }],
    cover: img("sugarforms", "cover", "SugarForms form builder on desktop and tablet"),
    gallery: [
      img("sugarforms", "home", "SugarForms home page: build forms visually, export clean code"),
      img("sugarforms", "mobile", "SugarForms website on a phone", true),
    ],
    verified: true,
    home: {
      title: "SugarForms — SaaS Platform",
      description: "A SaaS platform that enables developers to visually build, validate, publish, and export production-ready forms.",
      tags: ["SaaS", "Developer Tools", "Cloud Platform"],
    },
  },
  {
    slug: "eiffel-tower-electronics",
    name: "Eiffel Tower Electronics",
    title: "Eiffel Tower Electronics — E-commerce Platform",
    category: "E-commerce",
    filters: ["ecommerce", "web-mobile"],
    description:
      "An Arabic e-commerce experience for electronics, robotics, and educational components, designed to simplify product discovery and online shopping.",
    tags: ["E-commerce", "Electronics", "Web & Mobile"],
    intro:
      "An Arabic e-commerce experience for electronics, robotics, and educational components, designed to simplify product discovery and online shopping.",
    overview:
      "An Arabic online store for electronics, robotics and educational components. It helps customers discover products, shop easily, and reach project-building tools from the web and mobile.",
    capabilities: ["Arabic E-commerce Experience", "Product Discovery", "Catalog & Product Presentation", "Online Shopping Workflows"],
    links: [],
    cover: img("eiffel-tower-electronics", "cover", "Eiffel Tower Electronics Arabic store on desktop and phone"),
    gallery: [],
    verified: true,
  },
  {
    slug: "multiforms-advanced",
    name: "Multiforms Advanced",
    title: "Multiforms Advanced — Engineering Website",
    category: "Corporate Website",
    filters: ["digital-experiences", "web-mobile"],
    description:
      "A corporate digital experience for a glass façade and aluminum engineering company, presenting its services, project portfolio, and engineering expertise.",
    tags: ["Corporate Website", "Engineering", "B2B"],
    intro:
      "A corporate digital experience for a glass façade and aluminum engineering company, presenting its services, project portfolio, and engineering expertise.",
    overview:
      "A modern B2B website for a glass façade and aluminum engineering company. It presents the company's services, projects, partners and credibility, with a responsive layout that works from desktop to phone.",
    capabilities: ["Corporate Website", "Engineering Services Presentation", "Project Portfolio", "Responsive Digital Experience"],
    links: [{ label: "Visit Website", href: "https://multiformsadv.com/" }],
    cover: img("multiforms-advanced", "cover", "Multiforms Advanced website on desktop and phone"),
    gallery: [
      img("multiforms-advanced", "home", "Multiforms Advanced home page: engineering precision in every façade"),
      img("multiforms-advanced", "services", "Multiforms Advanced services section"),
      img("multiforms-advanced", "projects", "Multiforms Advanced project portfolio"),
      img("multiforms-advanced", "mobile", "Multiforms Advanced website on a phone", true),
    ],
    verified: true,
    home: {
      title: "Multiforms Advanced — Corporate Digital Experience",
      description:
        "A corporate website presenting the engineering capabilities, services, and projects of a glass façade and aluminum engineering company.",
      tags: ["Corporate Website", "Engineering", "B2B"],
    },
  },
  {
    slug: "reefiya",
    name: "Reefiya",
    title: "Reefiya — International Export Website",
    category: "Corporate Website · International Trade",
    filters: ["digital-experiences", "web-mobile"],
    description:
      "A bilingual digital experience for an Egyptian produce exporter, designed to communicate product specifications, export processes, market reach, and buyer requirements.",
    tags: ["Corporate Website", "International Trade", "B2B"],
    intro:
      "A bilingual digital experience for an Egyptian produce exporter, designed to communicate product specifications, export processes, market reach, and buyer requirements.",
    overview:
      "Reefiya exports Egyptian sweet potatoes to international markets. The website follows the produce from the field to dispatch, presents product specifications and target markets, and gives international buyers a clear way to request a quote.",
    capabilities: [
      "Bilingual Corporate Website",
      "Product & Specification Presentation",
      "Export Process Showcase",
      "International Buyer Inquiries",
      "Interactive Digital Experience",
    ],
    links: [{ label: "Visit Website", href: "https://reefiya.com/" }],
    cover: img("reefiya", "cover", "Reefiya website on desktop and phone"),
    gallery: [
      img("reefiya", "home", "Reefiya home page: from Egyptian fields to global shelves"),
      img("reefiya", "products", "Reefiya product section: one crop, multiple possibilities"),
      img("reefiya", "markets", "Reefiya markets section with an export map"),
      img("reefiya", "mobile", "Reefiya website on a phone", true),
    ],
    verified: true,
    home: {
      title: "Reefiya — International Export Website",
      description:
        "A digital experience for an Egyptian produce exporter, presenting product specifications, export capabilities, and international buyer inquiries.",
      tags: ["Corporate Website", "International Trade", "B2B"],
    },
  },
  {
    slug: "al-owaydan",
    name: "Abdulilah Al-Owaydan",
    title: "Abdulilah Al-Owaydan — Workforce Services Website",
    category: "Corporate Website",
    filters: ["digital-experiences", "web-mobile"],
    description:
      "A corporate website for a Saudi workforce services company, presenting staffing solutions for hospitality, healthcare, and commercial organizations.",
    tags: ["Corporate Website", "Workforce Services", "B2B"],
    intro:
      "A corporate website for a Saudi workforce services company, presenting staffing solutions for hospitality, healthcare, and commercial organizations.",
    overview:
      "A corporate website for a Saudi workforce services company. It presents staffing solutions for hotels, healthcare providers and companies, with industry-specific content and a clear path for clients to get in touch.",
    capabilities: ["Corporate Website", "Workforce Services Presentation", "Industry-Specific Content", "Client Inquiry Journey"],
    links: [{ label: "Visit Website", href: "https://ealowedan.com/" }],
    cover: img("al-owaydan", "cover", "Abdulilah Al-Owaydan website on desktop and phone"),
    gallery: [
      img("al-owaydan", "home", "Abdulilah Al-Owaydan home page: integrated workforce solutions for hospitality and services"),
      img("al-owaydan", "services", "Abdulilah Al-Owaydan services section"),
      img("al-owaydan", "mobile", "Abdulilah Al-Owaydan website on a phone", true),
    ],
    verified: true,
  },
  {
    slug: "sama-riyadh",
    name: "Sama Riyadh",
    title: "Sama Riyadh — Domestic Services Website",
    category: "Corporate Website",
    filters: ["digital-experiences", "web-mobile"],
    description:
      "A bilingual digital experience for a Saudi domestic workforce services company, presenting recruitment services, customer guidance, and inquiry channels.",
    tags: ["Bilingual Website", "Domestic Services", "Recruitment"],
    intro:
      "A bilingual digital experience for a Saudi domestic workforce services company, presenting recruitment services, customer guidance, and inquiry channels.",
    overview:
      "A bilingual website for a domestic services company in Saudi Arabia. It presents the company's workforce services and available nationalities, guides customers through the service request, and offers clear inquiry channels.",
    capabilities: ["Arabic & English Website", "Domestic Workforce Services", "Customer Guidance", "Service Inquiry Experience"],
    links: [{ label: "Visit Website", href: "https://www.smaryad.com/en" }],
    cover: img("sama-riyadh", "cover", "Sama Riyadh website on desktop and phone"),
    gallery: [
      img("sama-riyadh", "home", "Sama Riyadh home page: connecting clients with trusted services"),
      img("sama-riyadh", "about", "Sama Riyadh about section"),
      img("sama-riyadh", "services", "Sama Riyadh services section"),
      img("sama-riyadh", "mobile", "Sama Riyadh website on a phone", true),
    ],
    verified: true,
  },
  {
    slug: "zirconia-lab",
    name: "Zirconia Lab",
    title: "Zirconia Lab — Digital Experience",
    category: "Corporate Website",
    filters: ["digital-experiences", "web-mobile"],
    description:
      "A digital experience for a dental laboratory, designed to present its services and provide clear customer inquiry pathways.",
    tags: ["Corporate Website", "Dental Laboratory"],
    intro: "A digital experience for a dental laboratory, designed to present its services and provide clear customer inquiry pathways.",
    overview:
      "A website for a dental laboratory that presents its services and gives customers clear ways to get in touch.",
    capabilities: ["Corporate Website", "Services Presentation", "Customer Inquiry Pathways"],
    links: [],
    cover: img("zirconia-lab", "cover", "Dental laboratory website on desktop and phone"),
    gallery: [],
    // the public zirconialab.com site differs from the project in our records
    verified: false,
  },
];

export function getEngineeringProject(slug: string): EngineeringProject | undefined {
  return ENGINEERING_PROJECTS.find((p) => p.slug === slug);
}

/** Homepage "Selected Engineering Work", in the approved order. */
export const HOME_ENGINEERING = ["mr-price", "sugarforms", "multiforms-advanced", "reefiya"].map(
  (slug) => ENGINEERING_PROJECTS.find((p) => p.slug === slug)!,
);

/** Homepage "Engineering Capabilities" section (English only). */
export const ENGINEERING_HOME = {
  badge: "ENGINEERING CAPABILITIES",
  title: ["More than AI.", "Built from the ground up."] as [string, string],
  body: "Behind our AI solutions is a team capable of building complete business platforms, digital products, and applications — with or without AI.",
  cards: [
    { icon: "platform", title: "Business Platforms", text: "Custom systems for managing operations, customers, teams, and internal workflows." },
    { icon: "commerce", title: "E-commerce Solutions", text: "Connected commerce platforms that bring together ordering, catalogs, customer accounts, and business administration." },
    { icon: "devices", title: "Web & Mobile Applications", text: "Web platforms, mobile applications, and digital experiences designed around real users and business needs." },
    { icon: "cloud", title: "SaaS Products", text: "Cloud-based software products, scalable architectures, subscription workflows, and connected services." },
  ],
  work: {
    badge: "SELECTED ENGINEERING WORK",
    title: "Experience beyond the AI layer.",
    body: "A selection of platforms, applications, and digital experiences developed by our team.",
    cta: "View Project",
  },
  button: { label: "Explore Our Engineering Work", href: "/portfolio#engineering-work" },
} as const;

/** Our Work page, Section B (English only). */
export const ENGINEERING_WORK_COPY = {
  badge: "ENGINEERING WORK",
  title: ["Platforms, products,", "and digital experiences."] as [string, string],
  body: "Explore the broader engineering experience of our team, from business management systems and commerce platforms to SaaS products and corporate websites.",
  cta: "View Project",
  empty: "No projects in this category yet.",
} as const;

/** About page "Our Engineering Foundation" block (English only). */
export const ENGINEERING_ABOUT = {
  badge: "OUR ENGINEERING FOUNDATION",
  title: ["The capabilities behind", "complete solutions."] as [string, string],
  body: "Building useful AI often requires more than a model or an assistant. Our team also designs and develops the platforms, interfaces, integrations, and business systems that make technology work in practice. These engineering capabilities are available both as part of our AI solutions and as standalone software projects.",
  button: { label: "Explore Our Engineering Work", href: "/portfolio#engineering-work" },
} as const;

/** Footer "Engineering Capabilities" links (English only): each opens Our Work filtered to that category. */
export const ENGINEERING_FOOTER = {
  title: "Engineering Capabilities",
  links: [
    { label: "Business Platforms", filter: "business-platforms" },
    { label: "E-commerce Solutions", filter: "ecommerce" },
    { label: "Web & Mobile Applications", filter: "web-mobile" },
    { label: "SaaS Products", filter: "saas" },
  ] as { label: string; filter: EngineeringFilter }[],
};
