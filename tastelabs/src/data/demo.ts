export type IngredientUnit = "g" | "kg";

export type IngredientLine = {
  id: string;
  name: string;
  quantity: number;
  unit: IngredientUnit;
  role: string;
  notes?: string;
};

export type IngredientProfile = {
  id: string;
  name: string;
  category: string;
  commonUses: string;
  functionalRole: string;
  formulationConsiderations: string[];
  dataConfidence: string;
  sourceNote: string;
};

export type SensoryObservation = {
  attribute: string;
  rating: number;
  scale: number;
};

export type ExperimentRecord = {
  id: string;
  title: string;
  date: string;
  formulationVersion: string;
  batchDetails: string;
  notes: string;
  observations: SensoryObservation[];
};

export type BlueprintState = {
  name: string;
  code: string;
  category: string;
  description: string;
  intendedAudience: string;
  characteristics: {
    sweetnessTarget: string;
    acidityTarget: string;
    gingerIntensity: string;
    carbonation: string;
    packaging: string;
    developmentNotes: string;
  };
  objectives: string[];
  status: string;
};

export type DemoState = {
  blueprint: BlueprintState;
  formulation: IngredientLine[];
  batchLiters: number;
  pricesPerKg: Record<string, number | null>;
  packagingCostPerUnit: number | null;
  additionalCostPerUnit: number | null;
  activeExperimentId: string;
  comparisonVersions: [string, string];
};

export const characteristicOptions = {
  sweetnessTarget: ["Balanced — moderate", "Lower sweetness", "Pronounced sweetness"],
  acidityTarget: ["Bright", "Soft", "Very bright"],
  gingerIntensity: ["Medium warmth", "Gentle warmth", "Pronounced warmth"],
  carbonation: [
    "Lightly sparkling (concept target)",
    "Still (concept target)",
    "Highly carbonated (concept target)",
  ],
} as const;

export const initialBlueprint: BlueprintState = {
  name: "Ginger & Pineapple Refreshment",
  code: "ING-DEMO-001",
  category: "Non-alcoholic beverage / Refreshment",
  description:
    "An illustrative beverage concept pairing fresh ginger warmth with pineapple acidity. Sample project data only — not a tested or approved product.",
  intendedAudience: "Independent beverage brands exploring a botanical refreshment",
  characteristics: {
    sweetnessTarget: "Balanced — moderate",
    acidityTarget: "Bright",
    gingerIntensity: "Medium warmth",
    carbonation: "Lightly sparkling (concept target)",
    packaging: "250 ml glass bottle (concept consideration)",
    developmentNotes:
      "Illustrative development notes. No physical experiments, sensory panels or safety assessments have been performed on this sample project.",
  },
  objectives: [
    "Explore ginger warmth against pineapple brightness",
    "Keep the ingredient list short and legible",
    "Document a repeatable formulation baseline",
  ],
  status: "Illustrative concept and formulation draft",
};

export const initialFormulation: IngredientLine[] = [
  {
    id: "pineapple-juice",
    name: "Pineapple juice (unsweetened)",
    quantity: 620,
    unit: "g",
    role: "Base liquid, sweetness and acidity",
  },
  {
    id: "filtered-water",
    name: "Filtered water",
    quantity: 240,
    unit: "g",
    role: "Diluent",
  },
  {
    id: "ginger-juice",
    name: "Fresh ginger juice",
    quantity: 85,
    unit: "g",
    role: "Aromatic warmth",
  },
  {
    id: "lemon-juice",
    name: "Lemon juice",
    quantity: 35,
    unit: "g",
    role: "Acidity adjustment",
  },
  {
    id: "cane-sugar",
    name: "Cane sugar",
    quantity: 20,
    unit: "g",
    role: "Sweetness balance",
  },
];

export const comparisonFormulationV2: IngredientLine[] = [
  {
    id: "pineapple-juice",
    name: "Pineapple juice (unsweetened)",
    quantity: 600,
    unit: "g",
    role: "Base liquid, sweetness and acidity",
  },
  {
    id: "filtered-water",
    name: "Filtered water",
    quantity: 235,
    unit: "g",
    role: "Diluent",
  },
  {
    id: "ginger-juice",
    name: "Fresh ginger juice",
    quantity: 105,
    unit: "g",
    role: "Aromatic warmth",
  },
  {
    id: "lemon-juice",
    name: "Lemon juice",
    quantity: 40,
    unit: "g",
    role: "Acidity adjustment",
  },
  {
    id: "cane-sugar",
    name: "Cane sugar",
    quantity: 20,
    unit: "g",
    role: "Sweetness balance",
  },
];

export const formulationVersions: {
  id: string;
  label: string;
  line: IngredientLine[];
  summary: string;
}[] = [
  {
    id: "v1",
    label: "Version 01 — Baseline",
    line: initialFormulation,
    summary: "Illustrative starting proportions totalling 1,000 g.",
  },
  {
    id: "v2",
    label: "Version 02 — Ginger-forward",
    line: comparisonFormulationV2,
    summary: "Illustrative variation with more ginger and lemon, less pineapple and water.",
  },
];

export const ingredientProfiles: Record<string, IngredientProfile> = {
  "pineapple-juice": {
    id: "pineapple-juice",
    name: "Pineapple juice (unsweetened)",
    category: "Fruit juice",
    commonUses: "Beverage bases, fruit blends, refreshing accents",
    functionalRole: "Provides fruit character, sweetness and acidity in a beverage base",
    formulationConsiderations: [
      "Clarification and pulp level affect appearance and mouthfeel",
      "Acidity and sweetness vary between suppliers and harvests",
      "Confirm supplier specifications and processing details before development",
    ],
    dataConfidence: "General culinary reference — illustrative demo profile",
    sourceNote:
      "Descriptive context only. No supplier dataset, safety assessment or regulatory status is attached in this demo.",
  },
  "filtered-water": {
    id: "filtered-water",
    name: "Filtered water",
    category: "Base liquid",
    commonUses: "Dilution and beverage base",
    functionalRole: "Adjusts concentration and overall beverage strength",
    formulationConsiderations: [
      "Water quality and mineral content can influence taste",
      "Treatment requirements depend on production context",
    ],
    dataConfidence: "General culinary reference — illustrative demo profile",
    sourceNote: "Descriptive context only; no water-quality specification is supplied.",
  },
  "ginger-juice": {
    id: "ginger-juice",
    name: "Fresh ginger juice",
    category: "Botanical juice",
    commonUses: "Botanical beverages, tonics, warm flavour accents",
    functionalRole: "Adds aromatic pungency and perceived warmth",
    formulationConsiderations: [
      "Pungency varies considerably with raw material and extraction method",
      "Settling or separation may occur without processing control",
      "Confirm handling and specification requirements with your supplier",
    ],
    dataConfidence: "General culinary reference — illustrative demo profile",
    sourceNote: "Descriptive context only; no allergen, safety or shelf-life claim is made.",
  },
  "lemon-juice": {
    id: "lemon-juice",
    name: "Lemon juice",
    category: "Fruit juice",
    commonUses: "Acidity adjustment and flavour lift",
    functionalRole: "Contributes acidity and fresh aromatic notes",
    formulationConsiderations: [
      "Acidity varies by cultivar and processing",
      "Small changes can shift perceived balance in a low-sugar drink",
    ],
    dataConfidence: "General culinary reference — illustrative demo profile",
    sourceNote: "Descriptive context only; verify supplier specification for actual use.",
  },
  "cane-sugar": {
    id: "cane-sugar",
    name: "Cane sugar",
    category: "Sweetener",
    commonUses: "Sweetness and body in beverages",
    functionalRole: "Balances acidity and botanical pungency",
    formulationConsiderations: [
      "Dissolution behaviour depends on temperature and other solids",
      "Sensory role should be evaluated in physical bench tests",
    ],
    dataConfidence: "General culinary reference — illustrative demo profile",
    sourceNote: "Descriptive context only; no nutritional or regulatory claim is made.",
  },
};

/** Clearly labelled demonstration inputs — not supplier quotes or market prices. */
export const illustrativeSamplePricesPerKg: Record<string, number> = {
  "pineapple-juice": 4.2,
  "filtered-water": 0.3,
  "ginger-juice": 12.0,
  "lemon-juice": 5.5,
  "cane-sugar": 1.8,
};

export const illustrativePackagingCostPerUnit = 0.35;
export const illustrativeAdditionalCostPerUnit = 0.2;

export const sampleExperiments: ExperimentRecord[] = [
  {
    id: "EXP-001",
    title: "Baseline mix review (illustrative record)",
    date: "2026-09-14",
    formulationVersion: "v1",
    batchDetails: "1 L illustrative bench batch — sample entry only",
    notes:
      "Example of how a development observation would be recorded. This entry is illustrative sample data and does not represent an actual physical experiment.",
    observations: [
      { attribute: "Sweetness", rating: 3, scale: 5 },
      { attribute: "Acidity", rating: 4, scale: 5 },
      { attribute: "Aroma", rating: 3, scale: 5 },
      { attribute: "Overall preference", rating: 3, scale: 5 },
    ],
  },
  {
    id: "EXP-002",
    title: "Ginger-forward variation (illustrative record)",
    date: "2026-09-21",
    formulationVersion: "v2",
    batchDetails: "1 L illustrative bench batch — sample entry only",
    notes:
      "Example comparison note for a second iteration. All ratings below are sample values for demonstration and are not real tasting results.",
    observations: [
      { attribute: "Sweetness", rating: 3, scale: 5 },
      { attribute: "Acidity", rating: 4, scale: 5 },
      { attribute: "Ginger warmth", rating: 4, scale: 5 },
      { attribute: "Overall preference", rating: 4, scale: 5 },
    ],
  },
];

export const validationRequirements: string[] = [
  "Confirm ingredient specifications, handling requirements and supplier pricing",
  "Conduct physical bench experiments with documented methods and real measurements",
  "Run sensory evaluation with actual evaluators and a defined rating protocol",
  "Complete food safety, shelf-life, allergen and regulatory review with qualified specialists",
  "Validate packaging compatibility, fill volumes and manufacturing yield",
];

export function createInitialDemoState(): DemoState {
  return {
    blueprint: structuredClone(initialBlueprint),
    formulation: structuredClone(initialFormulation),
    batchLiters: 10,
    pricesPerKg: Object.fromEntries(
      initialFormulation.map((line) => [line.id, null]),
    ),
    packagingCostPerUnit: null,
    additionalCostPerUnit: null,
    activeExperimentId: sampleExperiments[0].id,
    comparisonVersions: ["v1", "v2"],
  };
}
