import { contactConfig } from "@/config/brand";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = NavLink & {
  children?: NavLink[];
};

export const primaryNavigation: NavItem[] = [
  {
    label: "Platform",
    href: "/platform",
    children: [
      {
        label: "Platform overview",
        href: "/platform",
        description: "A connected development environment",
      },
      {
        label: "Concept Studio",
        href: "/platform#concept-studio",
        description: "Turn an idea into a structured blueprint",
      },
      {
        label: "Formulation Studio",
        href: "/platform#formulation-studio",
        description: "Quantities, percentages and batch scaling",
      },
      {
        label: "Ingredient Intelligence",
        href: "/platform#ingredient-intelligence",
        description: "Traceable ingredient context",
      },
      {
        label: "Cost & Yield",
        href: "/platform#cost-yield",
        description: "Calculations from supplied inputs",
      },
      {
        label: "Experiment Lab",
        href: "/platform#experiment-lab",
        description: "Physical testing and sensory records",
      },
    ],
  },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Solutions", href: "/solutions" },
  { label: "Demo", href: "/demo" },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About Ingreients", href: "/about", description: "Purpose and approach" },
      {
        label: "Plans and Subscription",
        href: "/plans",
        description: "Contact-led platform access",
      },
      {
        label: "Contact the Team",
        href: contactConfig.mailto,
        description: `Email ${contactConfig.email}`,
      },
    ],
  },
];

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Platform",
    links: [
      { label: "Overview", href: "/platform" },
      { label: "Concept Studio", href: "/platform#concept-studio" },
      { label: "Formulation", href: "/platform#formulation-studio" },
      { label: "Ingredient Intelligence", href: "/platform#ingredient-intelligence" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Solutions", href: "/solutions" },
      { label: "Demo", href: "/demo" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: contactConfig.mailto },
    ],
  },
  {
    heading: "Access",
    links: [
      { label: "Plans and Subscription", href: "/plans" },
      { label: "Contact the Team", href: contactConfig.mailto },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
