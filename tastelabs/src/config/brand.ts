export const brand = {
  name: "Ingreient",
  wordmark: "INGREIENT",
  category: "AI FOOD & BEVERAGE INNOVATION",
  tagline: "Where food ideas become products.",
  statement:
    "An intelligent environment for developing food and beverage products — from the first concept to formulation, experimentation and refinement.",
  description:
    "An intelligent platform for conceptualising, formulating, experimenting with and refining food and beverage products.",
} as const;

/**
 * Central contact destination for the Zoho Mail inbox.
 * Enquiries are composed in the visitor's email app via mailto: — no server-side sending.
 */
export const contactConfig = {
  email: "enquiries@ingreients.com",
} as const;

export const ctaLabels = {
  exploreDemo: "Explore the Demo",
  openWorkspace: "Open Demo Workspace",
  discoverPlatform: "Discover the Platform",
  contactTeam: "Contact the Team",
} as const;
