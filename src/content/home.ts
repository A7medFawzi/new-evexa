/** Home page content (both languages), section by section. */
import type { Project } from "@/components/portfolio/ProjectCard";
import type { AboutCopy } from "@/content/about";
import type { Lang } from "@/config/site";

export interface HomeHeroCopy {
  badgeChip: string;
  badge: string;
  title: [string, string];
  /** desktop / tablet intro */
  intro: string;
  /** shorter intro shown on phones */
  introPhone: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}

export interface HomeAboutCopy {
  badge: string;
  /** statement that lights up word by word while scrolling */
  statement: string;
  button: { label: string; href: string };
}

export interface SectionIntro {
  badge: string;
  title: string;
  body: string;
  button: { label: string; href: string };
}

export interface HomeFeaturesCopy {
  /** the three showcase cards: connected systems, trusted knowledge, voice */
  cards: [FeatureCard, FeatureCard, FeatureCard];
  /** rows of topic chips scrolling inside the "trusted knowledge" card */
  chipRows: string[][];
  /** label above the voice player */
  voiceLabel: string;
  points: { title: string; text: string }[];
}

export interface ServiceCard {
  title: string;
  subtitle: string;
  text: string;
  image: string;
}

export interface HomeServicesCopy {
  badge: string;
  title: [string, string];
  body: string;
  button: { label: string; href: string };
  /** every card links to the contact page */
  cards: ServiceCard[];
  tags: string[];
}

export interface HomeSoftwareCopy {
  badge: string;
  title: [string, string];
  body: string;
  button: { label: string; href: string };
  cards: { title: string; text: string }[];
}

export interface HomeTrustCopy {
  badge: string;
  title: [string, string];
  body: string;
}

export interface HomeWorkCopy {
  badge: string;
  title: [string, string];
  body: string;
  button: { label: string; href: string };
  projects: Project[];
}

export interface HomeProductCopy {
  badge: string;
  title: [string, string];
  body: string;
  /** external product site (opens in a new tab) */
  button: { label: string; href: string };
  /** second button (site page, localized) */
  demo: { label: string; href: string };
  /** one tab per product screen, in PRODUCT_SCREENS order */
  tabs: { title: string; text: string; callout: string }[];
  /** short trust points under the showcase */
  points: string[];
}

export interface HomeProcessCopy {
  badge: string;
  title: [string, string];
  body: string;
  steps: { title: string; text: string }[];
}

export interface HomeChallengeCopy {
  badge: string;
  title: [string, string];
  text: string;
  button: { label: string; href: string };
}

export interface FeatureCard {
  title: string;
  text: string;
}

export interface HomeCopy {
  hero: HomeHeroCopy;
  about: HomeAboutCopy;
  /** heading inside the rotating image circle */
  circle: SectionIntro;
  features: HomeFeaturesCopy;
  services: HomeServicesCopy;
  /** "Beyond AI": software engineering services */
  software: HomeSoftwareCopy;
  work: HomeWorkCopy;
  /** "Trusted by" section: headline and the client & partner logo wall */
  trust: HomeTrustCopy;
  product: HomeProductCopy;
  /** "Why EVEXA" — same layout as the about page's approach section */
  why: AboutCopy["approach"];
  integrations: { badge: string; title: [string, string]; body: string; button: { label: string; href: string } };
  process: HomeProcessCopy;
  /** split card with a video: "Where does work slow down?" */
  challenge: HomeChallengeCopy;
  faqBadge: string;
  cta: { badge: string; title: [string, string]; text: string; button: string; href: string };
}

/**
 * Images around the rotating circle, one per arm: workplaces EVEXA builds
 * for (operations, retail, healthcare, hiring, real estate, training),
 * architecture and AI visuals, toned down so the ring reads as one set.
 */
export const CIRCLE_IMAGES = Array.from({ length: 12 }, (_, i) => `/images/circle/${String(i + 1).padStart(2, "0")}.webp`);

/** Project preview images (template artwork, shared with the portfolio page). */
const WORK_IMAGES: Project["images"][] = [
  [
    { src: "/images/projects/albetar/brand.webp", alt: "Betar Store logo" },
    { src: "/images/projects/albetar/platform.webp", alt: "Betar Store workstation builder with BETO recommending the right RAM and storage" },
  ],
  [
    { src: "/images/projects/mohami-smart/brand.webp", alt: "Mohami Smart logo, a golden scale of justice" },
    { src: "/images/projects/mohami-smart/dashboard.webp", alt: "Mohami Smart dashboard with the AI legal assistant analyzing a supply contract" },
  ],
  [
    { src: "/images/projects/business-operations/hrms.webp", alt: "BDCC HRMS, the human resources management system for Bin Delamah" },
    { src: "/images/projects/business-operations/pms.webp", alt: "Bin Delamah project management system" },
  ],
];

/**
 * Fan of Dealplier screenshots (left to right), cropped from the real app
 * screens on dealplier.com: RFQ inbox and RFQ detail under "RFQs,
 * organized", the opportunities pipeline and team dashboard in the middle,
 * My Day under "Follow-up, clear". Each has an English and an Arabic copy.
 */
/** Dealplier screens shown in the product showcase, one per tab. */
export const PRODUCT_SCREENS = ["rfq", "my-day", "pipeline", "dashboard"] as const;

/** Full-size and phone-size screenshot of one screen, in the page language. */
export function productScreen(name: (typeof PRODUCT_SCREENS)[number], lang: Lang) {
  return {
    src: `/images/dealplier/screens/${name}.${lang}.webp`,
    small: `/images/dealplier/screens/${name}-900.${lang}.webp`,
  };
}

const WHY_IMAGE = { src: "/images/hZgGlHpPFf0bbzHL7dI9MolatA.webp", alt: "Man using a laptop" };

/**
 * Business tools EVEXA connects AI to (the customer's own systems: email,
 * chat, files, CRM, ERP, databases), shown in the integrations ticker.
 */
export const INTEGRATION_LOGOS: ReadonlyArray<{ src: string; name: string }> = [
  { src: "/images/integrations/microsoft365.webp", name: "Microsoft 365" },
  { src: "/images/integrations/outlook.webp", name: "Outlook" },
  { src: "/images/integrations/teams.webp", name: "Microsoft Teams" },
  { src: "/images/integrations/whatsapp.webp", name: "WhatsApp Business" },
  { src: "/images/integrations/gmail.webp", name: "Gmail" },
  { src: "/images/integrations/googledrive.webp", name: "Google Drive" },
  { src: "/images/integrations/slack.webp", name: "Slack" },
  { src: "/images/integrations/salesforce.webp", name: "Salesforce" },
  { src: "/images/integrations/hubspot.webp", name: "HubSpot" },
  { src: "/images/integrations/zoho.webp", name: "Zoho" },
  { src: "/images/integrations/odoo.webp", name: "Odoo" },
  { src: "/images/integrations/sap.webp", name: "SAP" },
  { src: "/images/integrations/sharepoint.webp", name: "SharePoint" },
  { src: "/images/integrations/excel.webp", name: "Excel" },
  { src: "/images/integrations/postgresql.webp", name: "PostgreSQL" },
  { src: "/images/integrations/mysql.webp", name: "MySQL" },
];

/** White marks of six AI platforms wired into the "Connected Systems" card. */
export const CONNECTED_TOOLS = ["openai", "claude-ai", "google-gemini", "microsoft-azure", "aws", "google-cloud"].map(
  (name) => `/images/tools/mono/${name}.webp`,
);

/**
 * Logo wall under the "Trusted by" card: companies we built for (rows 1-2)
 * and the institutions and development partners we worked with (row 3).
 */
export const TRUST_LOGOS: ReadonlyArray<ReadonlyArray<{ src: string; alt: string; width: number; height: number }>> = [
  [
    { src: "/images/clients/al-owaydan.webp", alt: "Abdulilah Essa Al-Owaydan Co.", width: 259, height: 96 },
    { src: "/images/clients/eslah-services.webp", alt: "Eslah Maintenance Services", width: 342, height: 96 },
    { src: "/images/clients/enfty.webp", alt: "Enfty", width: 176, height: 96 },
    { src: "/images/clients/eiffel-tower.webp", alt: "Eiffel Tower Electronics", width: 360, height: 96 },
    { src: "/images/clients/brainbots.webp", alt: "Brain Bots", width: 247, height: 96 },
    { src: "/images/clients/samaa-al-riyadh.webp", alt: "Samaa Al Riyadh", width: 340, height: 96 },
  ],
  [
    { src: "/images/clients/bin-dalama.webp", alt: "Bin Delamah Contracting Co.", width: 203, height: 96 },
    { src: "/images/clients/albetar-store.webp", alt: "Albetar Store", width: 225, height: 96 },
    { src: "/images/clients/zirkona-lab.webp", alt: "Zirkona Lab", width: 274, height: 96 },
    { src: "/images/clients/multi-forms.webp", alt: "Multiforms Advanced", width: 410, height: 96 },
    { src: "/images/clients/welo.webp", alt: "Welo", width: 336, height: 96 },
  ],
  [
    { src: "/images/clients/bibliotheca-alexandrina.webp", alt: "Bibliotheca Alexandrina", width: 228, height: 96 },
    { src: "/images/clients/united-nations.webp", alt: "United Nations", width: 314, height: 96 },
    { src: "/images/clients/ai-industry-alliance.webp", alt: "AI Industry Alliance", width: 213, height: 96 },
    { src: "/images/clients/uk-international-development.webp", alt: "UK International Development", width: 358, height: 96 },
    { src: "/images/clients/alexandria-university.webp", alt: "Alexandria University", width: 215, height: 96 },
    { src: "/images/clients/kafrelsheikh-university.webp", alt: "Kafrelsheikh University", width: 110, height: 96 },
    { src: "/images/clients/ministry-youth-sports.webp", alt: "Ministry of Youth and Sports", width: 328, height: 96 },
  ],
];

/**
 * Selected client and partner logos in the strip under the hero (from
 * evexa.tech): the best-known partners alternate with key clients.
 */
export const HERO_LOGOS: ReadonlyArray<{ src: string; alt: string; width: number; height: number }> = [
  { src: "/images/clients/united-nations.webp", alt: "United Nations", width: 314, height: 96 },
  { src: "/images/clients/bin-dalama.webp", alt: "Bin Delamah Contracting Co.", width: 203, height: 96 },
  { src: "/images/clients/uk-international-development.webp", alt: "UK International Development", width: 358, height: 96 },
  { src: "/images/clients/albetar-store.webp", alt: "Albetar Store", width: 225, height: 96 },
  { src: "/images/clients/ministry-youth-sports.webp", alt: "Ministry of Youth and Sports", width: 328, height: 96 },
  { src: "/images/clients/al-owaydan.webp", alt: "Abdulilah Essa Al-Owaydan Co.", width: 259, height: 96 },
  { src: "/images/clients/bibliotheca-alexandrina.webp", alt: "Bibliotheca Alexandrina", width: 228, height: 96 },
  { src: "/images/clients/samaa-al-riyadh.webp", alt: "Samaa Al Riyadh", width: 340, height: 96 },
  { src: "/images/clients/alexandria-university.webp", alt: "Alexandria University", width: 215, height: 96 },
  { src: "/images/clients/ai-industry-alliance.webp", alt: "AI Industry Alliance", width: 213, height: 96 },
];

export const HOME_COPY: Record<Lang, HomeCopy> = {
  en: {
    hero: {
      badgeChip: "EVEXA",
      badge: "Custom AI Solutions",
      title: ["AI built around", "how you work."],
      intro: "We design and integrate AI assistants, knowledge systems, and workflow automation around your data, tools, and operations — in Arabic and English.",
      introPhone: "AI assistants, knowledge systems and workflow automation, in Arabic and English.",
      primary: { label: "Discuss Your Project", href: "/contact" },
      secondary: { label: "See Our Work", href: "#work" },
    },
    about: {
      badge: "About EVEXA",
      statement:
        "Before recommending a solution, we learn how your team works, where information gets stuck, and what needs to improve. Then we choose the right mix of AI, software, and integrations.",
      button: { label: "About EVEXA", href: "/about" },
    },
    circle: {
      badge: "Features",
      title: "More than a clever answer.",
      body: "Useful AI helps your team find information and get work done.",
      button: { label: "Explore Solutions", href: "#services" },
    },
    features: {
      cards: [
        { title: "Connected Systems", text: "Link AI to existing tools through available APIs." },
        { title: "Trusted Knowledge", text: "Ground answers in approved company sources." },
        { title: "Voice Interaction", text: "Enable speech input where the workflow calls for it." },
      ],
      chipRows: [
        ["Knowledge Search", "AI Assistants", "Document AI", "Automation", "Business Data", "Integrations"],
        ["Integrations", "Business Data", "Automation", "Document AI", "AI Assistants", "Knowledge Search"],
        ["AI Assistants", "Automation", "Integrations", "Knowledge Search", "Document AI", "Business Data"],
        ["Knowledge Search", "AI Assistants", "Automation", "Business Data", "Document AI", "Integrations"],
        ["Integrations", "Automation", "AI Assistants", "Business Data", "Document AI", "Knowledge Search"],
      ],
      voiceLabel: "Speech Recognition",
      points: [
        { title: "Role-Based Access", text: "Permissions designed around team roles." },
        { title: "Arabic & English", text: "Experiences designed for both languages." },
        { title: "Document Handling", text: "Extract and organize useful information." },
        { title: "Human Review", text: "Keep people involved in key decisions." },
      ],
    },
    services: {
      badge: "Solutions",
      title: ["Practical AI for", "real business needs."],
      body: "From knowledge search to automation, we build around real work.",
      button: { label: "Discuss Your Needs", href: "/contact" },
      cards: [
        { title: "Knowledge Search", subtitle: "Find What Matters", text: "Search policies and documents in natural language.", image: "/images/solutions/knowledge-search.en.webp" },
        { title: "AI Assistants", subtitle: "Built for Your Team", text: "Help teams ask questions and complete tasks.", image: "/images/solutions/ai-assistants.en.webp" },
        { title: "Document Intelligence", subtitle: "From Files to Data", text: "Extract, classify, and summarize document data.", image: "/images/solutions/document-intelligence.en.webp" },
        { title: "Workflow Automation", subtitle: "Less Manual Work", text: "Simplify repeat steps and route requests.", image: "/images/solutions/workflow-automation.en.webp" },
        { title: "AI Integration", subtitle: "Work with Your Tools", text: "Add AI to the platforms your team already uses.", image: "/images/solutions/ai-integration.en.webp" },
        { title: "Analytics & Forecasting", subtitle: "Insights for Planning", text: "Find patterns in business data to support planning.", image: "/images/solutions/analytics-forecasting.en.webp" },
      ],
      tags: ["Knowledge Search", "AI Assistants", "Document AI", "Automation", "Integrations", "Arabic NLP", "Business Data", "Analytics"],
    },
    software: {
      badge: "Beyond AI",
      title: ["Software built for the way", "your business runs."],
      body: "Not every business challenge needs AI. We also design and develop the platforms, applications, and integrations your teams and customers rely on.",
      button: { label: "Discuss a Software Project", href: "/contact" },
      cards: [
        { title: "Custom Business Platforms", text: "CRM, HR, project operations, approvals, portals, and internal tools shaped around your processes." },
        { title: "Web & Mobile Applications", text: "Customer portals, service platforms, and applications designed for practical, everyday use." },
        { title: "Dashboards & Reporting", text: "Operational dashboards, permissions, and reports that help teams see and manage their work." },
        { title: "Integrations & Digital Experience", text: "Connect APIs and existing systems, with UX and interface design that makes the software easier to use." },
      ],
    },
    work: {
      badge: "Selected Work",
      title: ["From retail to legal", "and construction."],
      body: "Explore how we apply AI and engineering to real business challenges across commerce, legal services, and business operations.",
      button: { label: "Explore Our Work", href: "/portfolio" },
      projects: [
        { href: "/portfolio/albetar", label: "AI", title: "Albetar", points: ["Bilingual Product Search", "Semantic Retrieval", "AI Recommendations", "Revenue Forecasting"], tags: ["Commerce AI", "RAG"], images: WORK_IMAGES[0] },
        { href: "/portfolio/mohami-smart", label: "LEGAL", title: "Mohami Smart", points: ["AI Legal Assistant", "Document Analysis", "Legal Drafting", "Case Management"], tags: ["LegalTech", "AI Workflows"], images: WORK_IMAGES[1] },
        { href: "/portfolio/business-operations", label: "OPS", title: "Bin Delamah", points: ["HR Workflows", "Project Operations", "Reports & Alerts", "Role-Based Access"], tags: ["HRMS", "PMS"], images: WORK_IMAGES[2] },
      ],
    },
    trust: {
      badge: "Clients & Partners",
      title: ["50+ projects for clients", "across the region."],
      body: "Including 15+ AI solutions, built with companies, institutions and development partners across Saudi Arabia, Egypt and the Arab world.",
    },
    product: {
      badge: "Our Product · AI Sales Assistant",
      title: ["Every RFQ in view.", "Every next step clear."],
      body: "Dealplier helps B2B sales teams manage RFQs, quotations, opportunities, and follow-ups in one connected workspace, with AI-assisted workflows designed for Arabic and English.",
      button: { label: "Explore Dealplier", href: "https://www.dealplier.com/" },
      demo: { label: "Request a Demo", href: "/contact" },
      tabs: [
        { title: "RFQ Inbox", text: "AI reads RFQ emails and attachments and pulls out the company, project, reference and deadline, each with its source.", callout: "Detected from the email · please confirm" },
        { title: "My Day", text: "Each morning, every salesperson sees what is overdue, what is due today, and a suggested next step for each deal.", callout: "Suggested next step · accept or dismiss" },
        { title: "Opportunities", text: "Every open RFQ and quotation in one list, ranked by what needs attention, with the next action and its owner.", callout: "Deal at risk · follow-up 4 days overdue" },
        { title: "Team Dashboard", text: "Managers see the pipeline, the workload, and why deals were won or lost, calculated from current records.", callout: "Overdue follow-ups escalate on their own" },
      ],
      points: ["Arabic & English", "Every value shows its source", "Nothing saved until a person confirms", "Each company's data isolated"],
    },
    why: {
      badge: "Why EVEXA",
      title: ["We build for what happens", "after the demo."],
      intro: "From prototypes to day-to-day use: software engineering, integrations, permissions, testing, and handover.",
      image: WHY_IMAGE,
      steps: [
        { tag: "Focus", title: "Business Need First", text: "Agree on the problem and outcome before choosing technology.", tags: ["Use Case", "Clear Outcome"] },
        { tag: "Fit", title: "Built for Your Environment", text: "Design around your existing systems, data, and processes.", tags: ["Your Systems", "Your Data"] },
        { tag: "Deliver", title: "Built to Work in Practice", text: "Handle the software and integration needed for daily work.", button: { label: "Discuss Your Project", href: "/contact" } },
      ],
    },
    integrations: {
      badge: "Integrations",
      title: ["Connect the tools your", "business already uses."],
      body: "We assess and build integrations with existing platforms and databases, based on available APIs, permissions, and each project's technical requirements.",
      button: { label: "Talk About Integration", href: "/contact" },
    },
    process: {
      badge: "Our Process",
      title: ["From business challenge", "to working systems."],
      body: "We define, design, build, test, and integrate practical solutions—AI-powered where useful, software-led where that is enough.",
      steps: [
        { title: "Understand", text: "Map workflows, users, data, and success criteria." },
        { title: "Build & Test", text: "Design, develop, and validate with practical use cases." },
        { title: "Integrate & Deliver", text: "Connect the relevant systems, prepare handover, and agree on support." },
      ],
    },
    challenge: {
      badge: "Let’s Start with the Problem",
      title: ["Where does work", "slow down?"],
      text: "Tell us what takes too long. We’ll explore if AI can help.",
      button: { label: "Discuss Your Challenge", href: "/contact" },
    },
    faqBadge: "FAQ",
    cta: {
      badge: "LET'S TALK",
      title: ["What would you like", "to build or improve?"],
      text: "Tell us about your business challenge or product idea. We'll get back to you within two working days to discuss the next step.",
      button: "Start the Conversation",
      href: "/contact",
    },
  },
  ar: {
    hero: {
      badgeChip: "EVEXA",
      badge: "حلول ذكاء اصطناعي",
      title: ["حلول ذكاء اصطناعي", "مبنية على طريقة عملك."],
      intro: "نصمم ونبني حلول ذكاء اصطناعي ومنصات أعمال وتطبيقات رقمية حول سير عملك وبياناتك وأدواتك الحالية.",
      introPhone: "حلول ذكاء اصطناعي ومنصات أعمال وتطبيقات رقمية، مبنية حول عملك.",
      primary: { label: "ناقش مشروعك", href: "/contact" },
      secondary: { label: "استكشف أعمالنا", href: "#work" },
    },
    about: {
      badge: "عن EVEXA",
      statement:
        "قبل أن نقترح أي حل، نفهم كيف يعمل فريقك، وأين تتعطل المعلومات، وما الذي يحتاج إلى تحسين. ثم نختار المزيج المناسب من الذكاء الاصطناعي والبرمجيات والتكاملات.",
      button: { label: "عن EVEXA", href: "/about" },
    },
    circle: {
      badge: "المميزات",
      title: "أكثر من مجرد إجابة ذكية.",
      body: "الذكاء الاصطناعي المفيد يساعد فريقك على الوصول للمعلومات وإنجاز العمل.",
      button: { label: "استكشف الحلول", href: "#services" },
    },
    features: {
      cards: [
        { title: "أنظمة مترابطة", text: "اربط الذكاء الاصطناعي بأدواتك\nعبر واجهات الربط المتاحة." },
        { title: "معلومات موثوقة", text: "إجابات تستند إلى مصادر\nالشركة المعتمدة." },
        { title: "التفاعل الصوتي", text: "أضف الإدخال الصوتي\nعندما يناسب طبيعة العمل." },
      ],
      chipRows: [
        ["البحث المعرفي", "المساعدات الذكية", "ذكاء المستندات", "الأتمتة", "بيانات الأعمال", "التكاملات"],
        ["التكاملات", "بيانات الأعمال", "الأتمتة", "ذكاء المستندات", "المساعدات الذكية", "البحث المعرفي"],
        ["المساعدات الذكية", "الأتمتة", "التكاملات", "البحث المعرفي", "ذكاء المستندات", "بيانات الأعمال"],
        ["البحث المعرفي", "المساعدات الذكية", "الأتمتة", "بيانات الأعمال", "ذكاء المستندات", "التكاملات"],
        ["التكاملات", "الأتمتة", "المساعدات الذكية", "بيانات الأعمال", "ذكاء المستندات", "البحث المعرفي"],
      ],
      voiceLabel: "التعرف على الصوت",
      points: [
        { title: "صلاحيات حسب الدور", text: "صلاحيات تتناسب مع أدوار المستخدمين." },
        { title: "العربية والإنجليزية", text: "تجربة مصممة للعمل باللغتين." },
        { title: "معالجة المستندات", text: "استخراج المعلومات وتنظيمها من المستندات." },
        { title: "مراجعة بشرية", text: "إشراك الفريق في مراجعة القرارات المهمة." },
      ],
    },
    services: {
      badge: "حلولنا",
      title: ["حلول ذكاء اصطناعي", "لاحتياجات أعمالك."],
      body: "من البحث المعرفي إلى الأتمتة، نقدم حلولًا تناسب سير العمل الفعلي.",
      button: { label: "ناقش احتياجك", href: "/contact" },
      cards: [
        { title: "البحث المعرفي", subtitle: "اعثر على ما تحتاجه", text: "ابحث في السياسات والمستندات بلغة طبيعية.", image: "/images/solutions/knowledge-search.ar.webp" },
        { title: "المساعدات الذكية", subtitle: "مصممة لفريقك", text: "مساعدات تدعم فريقك في الاستفسارات والمهام.", image: "/images/solutions/ai-assistants.ar.webp" },
        { title: "فهم المستندات", subtitle: "من الملفات إلى المعلومات", text: "استخرج المعلومات من المستندات وصنّفها ولخّصها.", image: "/images/solutions/document-intelligence.ar.webp" },
        { title: "أتمتة الإجراءات", subtitle: "عمل يدوي أقل", text: "بسّط المهام المتكررة ووجّه الطلبات.", image: "/images/solutions/workflow-automation.ar.webp" },
        { title: "دمج الذكاء الاصطناعي", subtitle: "يتكامل مع أنظمتك", text: "أضف قدرات ذكية إلى أنظمتك الحالية.", image: "/images/solutions/ai-integration.ar.webp" },
        { title: "التحليلات والتوقعات", subtitle: "رؤى تدعم التخطيط", text: "افهم أنماط البيانات وادعم قرارات التخطيط.", image: "/images/solutions/analytics-forecasting.ar.webp" },
      ],
      tags: ["البحث المعرفي", "المساعدات الذكية", "ذكاء المستندات", "الأتمتة", "التكاملات", "معالجة العربية", "بيانات الأعمال", "التحليلات"],
    },
    software: {
      badge: "ما بعد الذكاء الاصطناعي",
      title: ["برمجيات مبنية على", "طريقة عمل شركتك."],
      body: "ليس كل تحدٍّ في العمل يحتاج إلى ذكاء اصطناعي. نصمم ونطوّر أيضًا المنصات والتطبيقات والتكاملات التي يعتمد عليها فريقك وعملاؤك.",
      button: { label: "ناقش مشروعًا برمجيًا", href: "/contact" },
      cards: [
        { title: "منصات أعمال مخصصة", text: "أنظمة CRM والموارد البشرية وتشغيل المشاريع والموافقات والبوابات والأدوات الداخلية، مصممة حول إجراءاتك." },
        { title: "تطبيقات الويب والجوال", text: "بوابات العملاء ومنصات الخدمات وتطبيقات مصممة للاستخدام اليومي العملي." },
        { title: "لوحات المتابعة والتقارير", text: "لوحات تشغيلية وصلاحيات وتقارير تساعد الفرق على رؤية عملها وإدارته." },
        { title: "التكاملات وتجربة الاستخدام", text: "ربط واجهات APIs والأنظمة الحالية، مع تصميم واجهات وتجربة استخدام تجعل البرمجيات أسهل." },
      ],
    },
    work: {
      badge: "من أعمالنا",
      title: ["من التجارة إلى القانون", "والمقاولات."],
      body: "استكشف حلول ذكاء اصطناعي ومنصات أعمال مخصصة مختارة، من التجارة الذكية ومسارات العمل القانونية إلى الموارد البشرية وتشغيل المشاريع.",
      button: { label: "استكشف أعمالنا", href: "/portfolio" },
      projects: [
        { href: "/portfolio/albetar", label: "AI", title: "Albetar", points: ["بحث منتجات بلغتين", "استرجاع دلالي", "توصيات ذكية", "توقعات الإيرادات"], tags: ["ذكاء التجارة", "RAG"], images: WORK_IMAGES[0] },
        { href: "/portfolio/mohami-smart", label: "قانوني", title: "Mohami Smart", points: ["مساعد قانوني ذكي", "تحليل المستندات", "إعداد صيغ قانونية", "إدارة القضايا"], tags: ["تقنية قانونية", "إجراءات ذكية"], images: WORK_IMAGES[1] },
        { href: "/portfolio/business-operations", label: "تشغيل", title: "Bin Delamah", points: ["إجراءات الموارد البشرية", "العمليات والمشاريع", "التقارير والتنبيهات", "صلاحيات حسب الدور"], tags: ["HRMS", "PMS"], images: WORK_IMAGES[2] },
      ],
    },
    trust: {
      badge: "عملاؤنا وشركاؤنا",
      title: ["أكثر من 50 مشروعًا", "لعملاء في المنطقة."],
      body: "منها أكثر من 15 حل ذكاء اصطناعي، نفّذناها مع شركات ومؤسسات وجهات تنموية في السعودية ومصر والوطن العربي.",
    },
    product: {
      badge: "منتجنا · مساعد مبيعات بالذكاء الاصطناعي",
      title: ["كل طلب تسعير أمامك،", "وكل خطوة تالية واضحة."],
      body: "متابعة طلبات التسعير وعروض الأسعار والمتابعات بمساعدة الذكاء الاصطناعي، لفرق مبيعات الشركات.",
      button: { label: "اكتشف Dealplier", href: "https://www.dealplier.com/" },
      demo: { label: "اطلب عرضًا تجريبيًا", href: "/contact" },
      tabs: [
        { title: "صندوق طلبات التسعير", text: "يقرأ الذكاء الاصطناعي إيميلات الطلبات ومرفقاتها، ويستخرج الشركة والمشروع والمرجع والموعد النهائي، مع مصدر كل قيمة.", callout: "تم الاستخراج من الإيميل · بانتظار تأكيدك" },
        { title: "يومي", text: "كل صباح يشوف المندوب المتأخر والمستحق اليوم، مع خطوة مقترحة لكل صفقة.", callout: "خطوة مقترحة · اقبلها أو تجاهلها" },
        { title: "الفرص", text: "كل الطلبات والعروض المفتوحة في قائمة وحدة، مرتبة حسب الأولوية، مع الإجراء التالي والمسؤول عنه.", callout: "صفقة في خطر · متابعة متأخرة 4 أيام" },
        { title: "لوحة الفريق", text: "يتابع المدير خط المبيعات وتوزيع الشغل وأسباب الفوز والخسارة، محسوبة من البيانات الحالية.", callout: "المتابعات المتأخرة تتصعّد تلقائيًا" },
      ],
      points: ["عربي وإنجليزي", "كل قيمة تظهر مع مصدرها", "ما ينحفظ شي قبل تأكيد الموظف", "بيانات كل شركة معزولة"],
    },
    why: {
      badge: "لماذا EVEXA",
      title: ["نهتم بما يحدث", "بعد العرض التجريبي."],
      intro: "من النموذج الأولي إلى الاستخدام اليومي: هندسة البرمجيات والتكاملات والصلاحيات والاختبار والتسليم.",
      image: WHY_IMAGE,
      steps: [
        { tag: "الاحتياج", title: "احتياجات العمل أولًا", text: "نحدد المشكلة والنتيجة المطلوبة قبل اختيار التقنية.", tags: ["حالة استخدام", "نتيجة واضحة"] },
        { tag: "الملاءمة", title: "مناسب لبيئة عملك", text: "نصمم الحل وفق الأنظمة والبيانات وإجراءات العمل.", tags: ["أنظمتك", "بياناتك"] },
        { tag: "التنفيذ", title: "جاهز للاستخدام الفعلي", text: "ننفذ البرمجيات والتكاملات اللازمة للعمل اليومي.", button: { label: "ناقش مشروعك", href: "/contact" } },
      ],
    },
    integrations: {
      badge: "التكاملات",
      title: ["اربط الأدوات التي", "تعتمد عليها شركتك."],
      body: "ندرس ونبني التكامل مع المنصات وقواعد البيانات الحالية، بحسب واجهات الربط (APIs) المتاحة والصلاحيات والمتطلبات التقنية لكل مشروع.",
      button: { label: "ناقش متطلبات التكامل", href: "/contact" },
    },
    process: {
      badge: "منهجيتنا",
      title: ["من تحديات العمل", "إلى أنظمة تعمل فعلًا."],
      body: "نحدد الحلول العملية ونصممها ونبنيها ونختبرها وندمجها: بالذكاء الاصطناعي حيث يفيد، وبالبرمجيات حيث تكفي.",
      steps: [
        { title: "فهم الاحتياج", text: "نحدد سير العمل والمستخدمين والبيانات ومعايير النجاح." },
        { title: "التطوير والاختبار", text: "نصمم ونطوّر ونختبر على حالات استخدام عملية." },
        { title: "التكامل والتسليم", text: "نربط الأنظمة المعنية، ونجهز التسليم، ونتفق على الدعم." },
      ],
    },
    challenge: {
      badge: "لنبدأ من التحدي",
      title: ["أين تتباطأ", "إجراءات العمل؟"],
      text: "حدثنا عما يستغرق وقتًا طويلًا، لنحدد أين يمكن للذكاء الاصطناعي أن يساعد.",
      button: { label: "ناقش التحدي", href: "/contact" },
    },
    faqBadge: "الأسئلة الشائعة",
    cta: {
      badge: "لنتحدث",
      title: ["هل لديك عمل يستغرق", "وقتًا أطول مما يجب؟"],
      text: "أخبرنا ما هو، ونعود إليك خلال يومي عمل بتصوّر واضح لما يمكن تنفيذه.",
      button: "ابدأ المحادثة",
      href: "/contact",
    },
  },
};
