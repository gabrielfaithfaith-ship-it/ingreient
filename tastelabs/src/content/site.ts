export type PreviewKind = "blueprint" | "formulation" | "ingredient" | "cost" | "experiment" | "comparison";

export const journeyStages = [
  {
    number: "01",
    title: "Discover",
    description: "Concept and product brief",
    detail:
      "Shape an initial idea into a structured Product Blueprint with clear objectives, characteristics and development constraints.",
    preview: "blueprint" as PreviewKind,
  },
  {
    number: "02",
    title: "Develop",
    description: "Ingredients and formulation",
    detail:
      "Build preliminary formulations by mass, explore ingredient context and scale quantities to a chosen batch size.",
    preview: "formulation" as PreviewKind,
  },
  {
    number: "03",
    title: "Experiment",
    description: "Physical testing and evaluation",
    detail:
      "Record physical bench experiments and sensory observations against a specific formulation version.",
    preview: "experiment" as PreviewKind,
  },
  {
    number: "04",
    title: "Refine",
    description: "Comparison and improvement",
    detail:
      "Compare versions, review calculated differences against your objectives and document what still needs validation.",
    preview: "comparison" as PreviewKind,
  },
];

export const capabilities: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  visual: PreviewKind;
}[] = [
  {
    id: "concept-studio",
    eyebrow: "01 / CONCEPT DEVELOPMENT",
    title: "Concept Studio",
    description: "Develop structured food and beverage product concepts.",
    detail:
      "Capture the product idea, intended audience, characteristics, packaging considerations and development objectives in one editable Product Blueprint.",
    visual: "blueprint",
  },
  {
    id: "formulation-studio",
    eyebrow: "02 / FORMULATION SYSTEM",
    title: "Formulation Studio",
    description: "Explore ingredient quantities, proportions and formulation versions.",
    detail:
      "Enter ingredient quantities by mass, see percentages recalculate deterministically and scale a formulation to a chosen batch size.",
    visual: "formulation",
  },
  {
    id: "ingredient-intelligence",
    eyebrow: "03 / INGREDIENT INTELLIGENCE",
    title: "Ingredient Intelligence",
    description: "Explore ingredient information and formulation considerations.",
    detail:
      "Review descriptive context, functional roles and formulation considerations, with clear separation between sourced information and user-supplied notes.",
    visual: "ingredient",
  },
  {
    id: "cost-yield",
    eyebrow: "04 / COST & YIELD",
    title: "Cost & Yield Intelligence",
    description: "Understand calculations based on supplied ingredient and production information.",
    detail:
      "Enter your own prices, packaging and additional production inputs to see ingredient cost, estimated batch cost and estimated unit cost update.",
    visual: "cost",
  },
  {
    id: "experiment-lab",
    eyebrow: "05 / EXPERIMENT LAB",
    title: "Experiment Lab",
    description: "Document real-world development experiments.",
    detail:
      "Attach notes, physical observations and sensory ratings to a specific experiment and formulation version, without confusing them with predictions.",
    visual: "experiment",
  },
  {
    id: "evaluation",
    eyebrow: "06 / PRODUCT EVALUATION",
    title: "Product Evaluation",
    description: "Review development objectives, formulation changes and recorded results.",
    detail:
      "Compare formulation versions and bring blueprint, calculations, experiments and outstanding validation requirements into a development report.",
    visual: "comparison",
  },
];

export const workflowSteps = [
  {
    number: "01",
    title: "Start with an idea",
    description:
      "Begin with a product thought, a category, a consumer need or a gap you want to explore. Nothing needs to be fully formed.",
    kind: "Foundation" as const,
  },
  {
    number: "02",
    title: "Define the product",
    description:
      "Turn the idea into a Product Blueprint: category, intended audience, desired characteristics, objectives and constraints.",
    kind: "AI-assisted structure" as const,
  },
  {
    number: "03",
    title: "Explore ingredients",
    description:
      "Review ingredient roles and formulation considerations. Identify what is known, what is supplied by you and what still needs a verified source.",
    kind: "Context and sources" as const,
  },
  {
    number: "04",
    title: "Build a formulation",
    description:
      "Assemble preliminary quantities by mass. Percentages and batch quantities recalculate from the numbers you enter.",
    kind: "Deterministic calculation" as const,
  },
  {
    number: "05",
    title: "Conduct physical experiments",
    description:
      "Make a real bench sample, measure what happens and record the method, batch details and observations in Experiment Lab.",
    kind: "Physical validation" as const,
  },
  {
    number: "06",
    title: "Record results",
    description:
      "Document sensory observations against the specific experiment and formulation version, noting evaluator and date where available.",
    kind: "Actual observations" as const,
  },
  {
    number: "07",
    title: "Compare versions",
    description:
      "Inspect ingredient, percentage and cost differences between versions alongside your recorded notes, keeping calculations separate from opinions.",
    kind: "Calculated and subjective" as const,
  },
  {
    number: "08",
    title: "Refine the product",
    description:
      "Update the Blueprint, iterate on the formulation and maintain a development report that clearly lists what still requires validation.",
    kind: "Connected history" as const,
  },
];

export const audiences = [
  {
    id: "independent-creators",
    eyebrow: "01 / INDEPENDENT CREATORS",
    title: "Independent creators",
    description: "Explore product ideas and develop structured product concepts.",
    detail:
      "Move from a loose idea to a written Product Blueprint, a documented draft formulation and cost estimates built from your own numbers.",
    relevantModules: ["Concept Studio", "Formulation Studio", "Cost & Yield Intelligence"],
  },
  {
    id: "entrepreneurs",
    eyebrow: "02 / FOOD & BEVERAGE ENTREPRENEURS",
    title: "Food and beverage entrepreneurs",
    description: "Organise product development, formulations and experimentation.",
    detail:
      "Keep concepts, ingredient decisions, formulation iterations and bench notes connected as you prepare a product for real-world testing.",
    relevantModules: ["Product Blueprint", "Version Comparison", "Development Report"],
  },
  {
    id: "product-developers",
    eyebrow: "03 / PRODUCT DEVELOPERS",
    title: "Product developers",
    description: "Manage formulation iterations and development records.",
    detail:
      "Track version changes by mass and percentage, associate experiments with specific formulations and keep sensory records traceable.",
    relevantModules: ["Formulation Studio", "Experiment Lab", "Sensory Evaluation"],
  },
  {
    id: "established-businesses",
    eyebrow: "04 / ESTABLISHED BUSINESSES",
    title: "Established businesses",
    description: "Coordinate product innovation and structured development workflows.",
    detail:
      "Maintain coherent project documentation across concepts, formulations and evaluations, with access arrangements discussed directly with our team.",
    relevantModules: ["Product Evaluation", "Development Report", "Contact-led access"],
  },
];

export const problemPoints = [
  "Turning an idea into a structured product brief",
  "Managing ingredient quantities, percentages and batch sizes",
  "Estimating ingredient costs from your own inputs",
  "Recording physical experiments and sensory observations",
  "Comparing iterations and keeping a coherent development history",
];

export const integrityNotes = [
  "AI-assisted suggestions are labelled as suggestions and remain editable.",
  "Calculations use visible inputs you supply — no invented supplier prices.",
  "Physical experiments and sensory results are recorded separately from predictions.",
  "Ingreients does not certify food safety, shelf life, allergen status or regulatory compliance.",
];
