export const SITE_URL = "https://www.madebykubo.com";

export const CONTACT_EMAIL = "hello@madebykubo.com";

export const BOOKING_URL = "https://cal.com/kubo-bcumdk";

export const WHATSAPP_URL =
  "https://wa.me/2348133710146?text=Hi%20Shalom%2C%20I%20visited%20Made%20by%20Kubo%20and%20would%20like%20to%20book%20a%20Free%2020-Minute%20Workflow%20%26%20Security%20Check.%20My%20business%3A%20%20%7C%20Biggest%20repetitive%20task%3A%20";

export const WHATSAPP_DISPLAY = "0813 371 0146";
export const PHONE_E164 = "+2348133710146";
export const CV_PATH = "/Bamai-Shalom-Yakubu-CV.pdf";

export const PACKAGE_PRICES = {
  security: "50",
  notion: "100",
  whatsapp: "200",
} as const;

export const CREDENTIALS = [
  "B.Tech Cyber Security, Federal University of Technology Minna (2015-2021), Second Class (Upper) Honours",
  "IT Security Intern, Savana Smart Homes (03/2022-11/2022)",
  "UX Tester, Testbirds & Userfeel (11/2019-01/2021)",
  "Junior Cybersecurity Analyst, TechTribe NG (07/2019-12/2019)",
  "NYSC SAED Department, Voluntary Work Experience (12/2021-01/2022)",
  "Cybrary.it Certificates: Network Security (2019); Penetration Testing and Ethical Hacking (2019)",
  "Proficiency Certificate of Service (2022) & National Youth Service Corps (NYSC) Certificate",
] as const;

export function isBookingConfigured(): boolean {
  const trimmed = BOOKING_URL.trim();
  return (
    trimmed.startsWith("https://") &&
    !trimmed.includes("TBD") &&
    !trimmed.includes("[")
  );
}

export function buildWhatsAppUrl(flaggedLabels?: string[]): string {
  if (!flaggedLabels || flaggedLabels.length === 0) {
    return WHATSAPP_URL;
  }
  const msg = `Hi Shalom, I visited Made by Kubo and would like to book a Free 20-Minute Workflow & Security Check. My business:  | Biggest repetitive task: ${flaggedLabels.join(
    ", "
  )}`;
  return `https://wa.me/2348133710146?text=${encodeURIComponent(msg)}`;
}

export function buildEmailUrl(flaggedLabels?: string[]): string {
  const subject = "Free 20-Min Workflow & Security Check";
  const body =
    flaggedLabels && flaggedLabels.length > 0
      ? `Hi Shalom,\n\nI would like to book a Free 20-Minute Workflow & Security Check.\n\nName:\nBusiness:\nBiggest repetitive task we want to automate: ${flaggedLabels.join(
          ", "
        )}\n\nLooking forward to speaking with you.`
      : "Hi Shalom,\n\nI would like to book a Free 20-Minute Workflow & Security Check.\n\nName:\nBusiness:\nBiggest repetitive task we want to automate:\n\nLooking forward to speaking with you.";

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/games", label: "Games" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const SOCIAL_PROFILES = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/bamai-shalom-b13604132",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/madebykubo",
  },
  {
    name: "Notion",
    href: "https://www.notion.com/@madebykubo",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@madebykubo",
  },
] as const;

export interface ServicePackage {
  id: "security" | "notion" | "whatsapp";
  name: string;
  priceLabel: string;
  summary: string;
  included: readonly [string, string, string];
  role: "Primary offer" | "Add-on";
  anchorId: string;
}

export const PACKAGES: ServicePackage[] = [
  {
    id: "security",
    name: "Security Check",
    priceLabel: `From $${PACKAGE_PRICES.security}`,
    summary:
      "Practical review of logins, devices, shared files, and customer-data handling for small teams.",
    included: [
      "Audit of business logins, accounts, and two-factor settings",
      "Check of shared files, spreadsheets, and open client links",
      "Plain-language one-page findings sheet within 48 hours",
    ],
    role: "Add-on",
    anchorId: "cybersecurity",
  },
  {
    id: "notion",
    name: "Notion Setup",
    priceLabel: `From $${PACKAGE_PRICES.notion}`,
    summary:
      "Custom Notion workspace organized around your orders, clients, projects, or hiring pipeline.",
    included: [
      "Custom Notion databases built for your daily workflow",
      "Clean role permissions so sensitive client data stays private",
      "Short walkthrough video so your team can use it right away",
    ],
    role: "Add-on",
    anchorId: "notion",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Automation",
    priceLabel: `From $${PACKAGE_PRICES.whatsapp}`,
    summary:
      "Order capture, auto-replies, and customer follow-ups on WhatsApp Business connected to a sheet or Notion.",
    included: [
      "Structured WhatsApp order intake and reference photo logging",
      "Automated status updates, replies, and customer follow-ups",
      "Connected to Google Sheets or Notion with clean data access",
    ],
    role: "Primary offer",
    anchorId: "whatsapp",
  },
];

export const SERVICES_LIST = [
  {
    id: "whatsapp",
    name: "WhatsApp Automation",
    heading: "WhatsApp order and follow-up automation",
    whatItIs:
      "Automate customer enquiries, order capture, reference photo collection, and progress updates on WhatsApp Business.",
    outcome:
      "Customers get clear answers and stage updates without staff typing the same replies all day.",
    proof: "About 10 hrs/week (Kaftan brand)",
  },
  {
    id: "notion",
    name: "Notion Systems",
    heading: "Custom Notion workspaces for small teams",
    whatItIs:
      "Build one structured Notion workspace for client records, orders, projects, and hiring.",
    outcome:
      "Your whole team works from one source of truth instead of hunting through scattered spreadsheets and chats.",
    proof: "One organized workspace with a short team walkthrough",
  },
  {
    id: "workflow",
    name: "Workflow Automation",
    heading: "Connected tools without manual handoffs",
    whatItIs:
      "Connect WhatsApp, email waitlists, forms, spreadsheets, and Notion so work moves cleanly between tools.",
    outcome:
      "Every enquiry, sign-up, and update flows automatically so nothing falls through the cracks.",
    proof: "44 sign-ups, 100% followed up automatically (Carpilot)",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity Check",
    heading: "Cybersecurity check for small businesses in Abuja",
    whatItIs:
      "Hands-on review of your website, business logins, shared folders, devices, and customer-data handling.",
    outcome:
      "Spot exposed links and shared-password risks early, and fix them with a plain-language priority sheet.",
    proof: "One-page findings delivered within 48 hours",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    timeframe: "20 minutes",
    title: "Free 20-min check",
    detail:
      "We walk through one workflow in your business, spot 3 daily time-wasters, and flag 1 immediate security risk.",
    deliverable: "Live screen review in plain language with zero obligation.",
  },
  {
    step: 2,
    timeframe: "Within 48 hours",
    title: "One-page findings in 48 hours",
    detail:
      "You receive a plain-language one-page report showing what to fix first, what to automate, and where customer data is exposed.",
    deliverable: "A single-page action sheet you can share straight with your team.",
  },
  {
    step: 3,
    timeframe: "Build phase",
    title: "Build and automate",
    detail:
      "I set up your WhatsApp automation, custom Notion workspace, or security fixes and lock down access without disrupting daily operations.",
    deliverable: "Working system plus a short walkthrough video for your staff.",
  },
  {
    step: 4,
    timeframe: "Handover",
    title: "Verify and measure",
    detail:
      "We test real client flows together and confirm that orders, follow-ups, and team permissions run cleanly without manual chasing.",
    deliverable: "Verified automation and locked-down customer data access.",
  },
] as const;

export const CASE_STUDIES = {
  kaftan: {
    id: "kaftan-brand",
    category: "WhatsApp Automation",
    clientType: "Kaftan fashion brand",
    problem:
      "Customer data was scattered, reference pictures were unorganized, and customers never knew what stage the tailor was at with their order.",
    whatIBuilt:
      "An automated WhatsApp system that serves the customer from enquiry to order, reference pictures, progress updates, delivery, and complaints, all in one chat.",
    primaryResult: "About 10 hours saved per week",
    secondaryResult: "Customers always know their order status",
    note: "Approximate metric",
  },
  carpilot: {
    id: "carpilot",
    category: "Idea Validation & Email Follow-up",
    clientType: "Startup (Carpilot)",
    problem:
      "The founders needed to test whether people wanted the product before spending time and money building it.",
    whatIBuilt:
      "A launch site that captured interest through a waitlist, plus an automated email system that follows up with everyone who signed up.",
    primaryResult: "44 sign-ups, 100% followed up automatically",
    secondaryResult: "Idea tested before full build",
    note: "Verified launch count",
  },
  ideaIncubator: {
    id: "idea-incubator",
    category: "Notion System",
    clientType: "Solo builders",
    problem:
      "Too many ideas, and no quick way to filter them, so time goes into things that do not matter.",
    whatIBuilt:
      "“The Idea Incubator & Validation Lab”, a Notion system that scores and filters ideas fast so only the ones that matter get built.",
    primaryResult: "Ideas validated in minutes, not weeks",
    secondaryResult: "One structured Notion system for scoring and filtering ideas",
    note: "Approximate metric",
  },
} as const;

export const GAMES_CATALOG = [
  {
    id: "brainsweep" as const,
    name: "BrainSweep",
    tag: "Embeddable widget",
    audience: "For blogs, newsletters and apps",
    href: "https://brainsweep.madebykubo.com",
    domain: "brainsweep.madebykubo.com",
    points: [
      "60-second daily habit",
      "Embeds with a snippet",
      "Works offline",
      "Best score brings people back",
    ],
    offerLine: "Monthly widget license",
  },
  {
    id: "tilecraft" as const,
    name: "TileCraft",
    tag: "Sponsors and ads",
    audience: "For brands and creators",
    href: "https://tilecraft.madebykubo.com",
    domain: "tilecraft.madebykubo.com",
    points: [
      "Sponsor placements inside the puzzle flow",
      "Custom photo puzzles",
      "Online duels and community marketplace",
      "Offline PWA",
    ],
    offerLine: "Sponsor packages",
  },
  {
    id: "stackfour" as const,
    name: "Stack Four",
    tag: "Casual and multiplayer",
    audience: "For communities and events",
    href: "https://stackfour.madebykubo.com",
    domain: "stackfour.madebykubo.com",
    points: [
      "4 AI levels and Daily Puzzles",
      "Online room codes",
      "Pass and play",
      "Familiar rules, no learning curve",
    ],
    offerLine: "White-label version",
  },
] as const;

export const HOME_PROOF_STRIP = [
  "About 10 hrs/week saved, Kaftan brand",
  "44 sign-ups, 100% followed up automatically, Carpilot",
  "B.Tech Cybersecurity, FUT Minna",
] as const;
