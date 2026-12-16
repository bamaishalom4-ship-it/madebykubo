export const SITE_URL = "https://www.madebykubo.com";

export const BOOKING_URL = "https://cal.com/kubo-bcumdk";

export const WHATSAPP_URL =
  "https://wa.me/2348133710146?text=Hi%20Shalom%2C%20I%20visited%20Made%20by%20Kubo%20and%20would%20like%20to%20book%20a%20Free%2020-Minute%20Workflow%20%26%20Security%20Check.%20My%20business%3A%20%20%7C%20Biggest%20repetitive%20task%3A%20";

export const CONTACT_EMAIL = "madebykubo@gmail.com";

export const WHATSAPP_DISPLAY = "0813 371 0146";
export const PHONE_E164 = "+2348133710146";
export const CV_PATH = "/Bamai-Shalom-Yakubu-CV.pdf";

export function getBookingUrl(): string {
  const trimmed = BOOKING_URL.trim();
  const isPlaceholder =
    !trimmed ||
    trimmed.includes("PLACEHOLDER") ||
    trimmed.includes("YOUR_") ||
    trimmed.includes("example.com") ||
    !trimmed.startsWith("http");

  return isPlaceholder ? WHATSAPP_URL : trimmed;
}

export const PRIMARY_BOOKING_URL = getBookingUrl();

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

export const ARCADE_GAMES = [
  {
    name: "TileCraft",
    href: "https://tilecraft.madebykubo.com",
    domain: "tilecraft.madebykubo.com",
    summary: "Sliding tile puzzle with custom photo cropper and offline PWA mode.",
  },
  {
    name: "BrainSweep",
    href: "https://brainsweep.madebykubo.com",
    domain: "brainsweep.madebykubo.com",
    summary: "Number extraction puzzle and embeddable engagement widget.",
  },
  {
    name: "Stack Four",
    href: "https://stackfour.madebykubo.com",
    domain: "stackfour.madebykubo.com",
    summary: "Tabletop Connect Four with AI opponents, daily puzzles, and online rooms.",
  },
] as const;

export interface ServicePackage {
  id: "whatsapp" | "notion" | "security";
  name: string;
  startingPrice: string;
  summary: string;
  badge?: string;
  servicePath: string;
  serviceLinkLabel: string;
  role: "Lead service" | "Add-on";
}

export const PACKAGES: ServicePackage[] = [
  {
    id: "whatsapp",
    name: "WhatsApp Automation",
    startingPrice: "Starting at $200",
    summary:
      "Order capture, auto-replies and follow-ups on WhatsApp Business, connected to a sheet or Notion.",
    badge: "Most popular",
    servicePath: "/whatsapp-automation-nigeria",
    serviceLinkLabel: "WhatsApp automation details",
    role: "Lead service",
  },
  {
    id: "notion",
    name: "Notion Setup",
    startingPrice: "Starting at $100",
    summary:
      "A custom Notion workspace for orders, clients or tasks, plus a short walkthrough video.",
    servicePath: "/notion-setup",
    serviceLinkLabel: "Notion setup details",
    role: "Add-on",
  },
  {
    id: "security",
    name: "Security Check",
    startingPrice: "Starting at $50",
    summary:
      "Review of logins, devices, shared files and customer-data handling. One-page findings within 48 hours.",
    servicePath: "/cybersecurity-check-abuja",
    serviceLinkLabel: "Security check details",
    role: "Add-on",
  },
];

export const CASE_STUDIES = [
  {
    id: "kaftan-brand",
    category: "WhatsApp Automation",
    clientType: "Kaftan fashion brand",
    problem:
      "Customer data was scattered, reference pictures were unorganized, and customers never knew what stage the tailor was at with their order.",
    whatIBuilt:
      "An automated WhatsApp system that serves the customer from enquiry to order, reference pictures, progress updates, delivery, and complaints, all in one chat.",
    primaryResult: "About 10 hours saved per week",
    secondaryResult: "Customers always know their order status",
    note: "Approximate",
  },
  {
    id: "idea-incubator",
    category: "Notion System",
    clientType: "Solo builders",
    problem:
      "Too many ideas, and no quick way to filter them, so time goes into things that do not matter.",
    whatIBuilt:
      "“The Idea Incubator & Validation Lab”, a Notion system that scores and filters ideas fast so only the ones that matter get built.",
    primaryResult: "Ideas validated in minutes, not weeks",
    secondaryResult: "One structured Notion workspace for scoring and filtering",
    note: "Approximate",
  },
  {
    id: "carpilot",
    category: "Waitlist & Email Follow-up",
    clientType: "Startup (Carpilot)",
    problem:
      "The founders needed to test whether people wanted the product before spending time and money building it.",
    whatIBuilt:
      "A launch site that captured interest through a waitlist, plus an automated email system that follows up with everyone who signed up.",
    primaryResult: "44 sign-ups",
    secondaryResult: "Every sign-up followed up automatically before full build",
    note: "Verified launch count",
  },
] as const;

export const CREDENTIALS = [
  "B.Tech Cyber Security, Federal University of Technology Minna (2021), Second Class Upper",
  "IT Security Intern, Savana Smart Homes (2022)",
  "Junior Cybersecurity Analyst, TechTribe NG (2019)",
  "UX Tester, Testbirds & Userfeel (2019–2021)",
  "Cybrary certificates: Network Security; Penetration Testing and Ethical Hacking (2019)",
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    timeframe: "20 minutes",
    title: "Free 20-min check",
    detail:
      "We walk through one workflow in your business, spot 3 daily time-wasters, and flag 1 immediate security risk.",
    deliverable: "Live screen review with plain language and zero obligation.",
  },
  {
    step: 2,
    timeframe: "Within 48 hours",
    title: "One-page findings in 48 hours",
    detail:
      "You receive a plain-language one-page report showing what to fix first, what to automate, and where customer data is exposed.",
    deliverable: "A single-page action sheet you can hand straight to your team.",
  },
  {
    step: 3,
    timeframe: "Build phase",
    title: "Build and automate",
    detail:
      "I set up your WhatsApp automation, custom Notion workspace, or security fixes and lock down access without disrupting daily operations.",
    deliverable: "Working system plus a short walkthrough video for your team.",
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

export const SERVICE_PAGE_LINKS = [
  {
    name: "WhatsApp Automation (Nigeria)",
    href: "/whatsapp-automation-nigeria",
  },
  {
    name: "Notion Setup",
    href: "/notion-setup",
  },
  {
    name: "Cybersecurity Check (Abuja)",
    href: "/cybersecurity-check-abuja",
  },
] as const;
