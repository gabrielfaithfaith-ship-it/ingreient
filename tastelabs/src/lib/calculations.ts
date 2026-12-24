import type { IngredientLine, IngredientUnit } from "@/data/demo";

/** Valid mass conversions only — no volumetric or density assumptions are invented. */
const unitToGrams: Record<IngredientUnit, number> = {
  g: 1,
  kg: 1000,
};

export function toGrams(quantity: number, unit: IngredientUnit): number {
  if (!Number.isFinite(quantity) || quantity < 0) return 0;
  return quantity * unitToGrams[unit];
}

export function round(value: number, decimals = 2): number {
  if (!Number.isFinite(value)) return 0;
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export type CalculatedLine = IngredientLine & {
  grams: number;
  percentage: number;
};

export type FormulationCalculation = {
  lines: CalculatedLine[];
  totalGrams: number;
  totalPercentage: number;
  totalsTo100: boolean;
};

export function calculateFormulation(lines: IngredientLine[]): FormulationCalculation {
  const gramsLines = lines.map((line) => ({ ...line, grams: toGrams(line.quantity, line.unit) }));
  const totalGrams = gramsLines.reduce((sum, line) => sum + line.grams, 0);

  const calculated = gramsLines.map((line) => ({
    ...line,
    percentage: totalGrams > 0 ? (line.grams / totalGrams) * 100 : 0,
  }));

  const totalPercentage = calculated.reduce((sum, line) => sum + line.percentage, 0);

  return {
    lines: calculated,
    totalGrams: round(totalGrams, 2),
    totalPercentage: round(totalPercentage, 2),
    totalsTo100: totalGrams > 0 && Math.abs(totalPercentage - 100) < 0.05,
  };
}

/**
 * Batch scaling assumes 1 kg = 1 L for this illustrative beverage demo.
 * The assumption is shown to the visitor in the interface wherever scaling is used.
 */
export const DEMO_DENSITY_KG_PER_LITER = 1;

export type BatchCalculation = {
  lines: CalculatedLine[];
  totalGrams: number;
  scaleFactor: number;
};

export function calculateBatch(
  lines: IngredientLine[],
  batchLiters: number,
  densityKgPerLiter = DEMO_DENSITY_KG_PER_LITER,
): BatchCalculation {
  const base = calculateFormulation(lines);
  const targetGrams = Math.max(0, batchLiters) * densityKgPerLiter * 1000;
  const scaleFactor = base.totalGrams > 0 ? targetGrams / base.totalGrams : 0;

  const scaledLines: CalculatedLine[] = base.lines.map((line) => ({
    ...line,
    grams: round(line.grams * scaleFactor, 2),
    quantity: round(line.grams * scaleFactor, 2),
    unit: "g",
  }));

  return {
    lines: scaledLines,
    totalGrams: round(scaledLines.reduce((sum, line) => sum + line.grams, 0), 2),
    scaleFactor,
  };
}

export type CostCalculation = {
  ingredientCost: number;
  packagingCost: number;
  additionalCost: number;
  batchCost: number;
  costPerUnit: number;
  lineCosts: Record<string, number | null>;
  missingPriceCount: number;
  isComplete: boolean;
};

export function calculateCosts({
  scaledLines,
  pricesPerKg,
  packagingCostPerUnit,
  additionalCostPerUnit,
  batchUnits,
}: {
  scaledLines: CalculatedLine[];
  pricesPerKg: Record<string, number | null>;
  packagingCostPerUnit: number | null;
  additionalCostPerUnit: number | null;
  batchUnits: number;
}): CostCalculation {
  const lineCosts: Record<string, number | null> = {};
  let missingPriceCount = 0;
  let ingredientCost = 0;

  for (const line of scaledLines) {
    const price = pricesPerKg[line.id];
    if (price === null || price === undefined || !Number.isFinite(price) || price < 0) {
      lineCosts[line.id] = null;
      missingPriceCount += 1;
    } else {
      const cost = (line.grams / 1000) * price;
      lineCosts[line.id] = round(cost, 4);
      ingredientCost += cost;
    }
  }

  const units = Math.max(0, batchUnits);
  const packagingCost =
    packagingCostPerUnit !== null && Number.isFinite(packagingCostPerUnit) && packagingCostPerUnit >= 0
      ? packagingCostPerUnit * units
      : 0;
  const additionalCost =
    additionalCostPerUnit !== null &&
    Number.isFinite(additionalCostPerUnit) &&
    additionalCostPerUnit >= 0
      ? additionalCostPerUnit * units
      : 0;

  const batchCost = ingredientCost + packagingCost + additionalCost;
  const isComplete =
    missingPriceCount === 0 &&
    packagingCostPerUnit !== null &&
    additionalCostPerUnit !== null;

  return {
    ingredientCost: round(ingredientCost, 2),
    packagingCost: round(packagingCost, 2),
    additionalCost: round(additionalCost, 2),
    batchCost: round(batchCost, 2),
    costPerUnit: units > 0 ? round(batchCost / units, 4) : 0,
    lineCosts,
    missingPriceCount,
    isComplete,
  };
}

export type ComparisonRow = {
  ingredientId: string;
  name: string;
  status: "unchanged" | "changed" | "added" | "removed";
  baseGrams: number;
  compareGrams: number;
  gramDelta: number;
  basePercentage: number;
  comparePercentage: number;
  percentageDelta: number;
};

export function compareFormulations(base: IngredientLine[], compare: IngredientLine[]): {
  rows: ComparisonRow[];
  baseTotalGrams: number;
  compareTotalGrams: number;
} {
  const baseCalc = calculateFormulation(base);
  const compareCalc = calculateFormulation(compare);
  const ids = new Set([
    ...baseCalc.lines.map((line) => line.id),
    ...compareCalc.lines.map((line) => line.id),
  ]);

  const rows: ComparisonRow[] = Array.from(ids).map((id) => {
    const a = baseCalc.lines.find((line) => line.id === id);
    const b = compareCalc.lines.find((line) => line.id === id);
    const baseGrams = a?.grams ?? 0;
    const compareGrams = b?.grams ?? 0;
    const basePercentage = a?.percentage ?? 0;
    const comparePercentage = b?.percentage ?? 0;
    const changed = Math.abs(baseGrams - compareGrams) > 0.01;

    return {
      ingredientId: id,
      name: b?.name ?? a?.name ?? id,
      status: !a ? "added" : !b ? "removed" : changed ? "changed" : "unchanged",
      baseGrams: round(baseGrams, 2),
      compareGrams: round(compareGrams, 2),
      gramDelta: round(compareGrams - baseGrams, 2),
      basePercentage: round(basePercentage, 2),
      comparePercentage: round(comparePercentage, 2),
      percentageDelta: round(comparePercentage - basePercentage, 2),
    };
  });

  return {
    rows,
    baseTotalGrams: baseCalc.totalGrams,
    compareTotalGrams: compareCalc.totalGrams,
  };
}

export function formatNumber(value: number, decimals = 2): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
