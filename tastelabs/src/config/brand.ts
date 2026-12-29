export const brand = {
  name: "Ingreients",
  wordmark: "INGREIENTS",
  category: "AI FOOD & BEVERAGE INNOVATION",
  tagline: "Where food ideas become products.",
  statement:
    "An AI-assisted environment for developing food and beverage products — from structured concepts and ingredient intelligence to formulation support, experimentation and refinement.",
  description:
    "An AI-assisted platform for structuring concepts, exploring ingredients, developing formulations and documenting real experimentation.",
} as const;

/**
 * Central contact destination.
 * Every contact link opens the visitor's email app via a plain mailto: — no form or server-side sending.
 */
export const contactConfig = {
  email: "hello@ingreients.com",
  mailto: "mailto:hello@ingreients.com",
} as const;

export const ctaLabels = {
  exploreDemo: "Explore the Demo",
  openWorkspace: "Open Demo Workspace",
  discoverPlatform: "Discover the Platform",
  contactTeam: "Contact the Team",
} as const;
