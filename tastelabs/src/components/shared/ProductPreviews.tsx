import { Badge } from "@/components/ui/Badge";
import { ProductSurface, StatusIndicator } from "@/components/shared/ProductSurface";
import {
  comparisonFormulationV2,
  illustrativeAdditionalCostPerUnit,
  illustrativePackagingCostPerUnit,
  illustrativeSamplePricesPerKg,
  initialBlueprint,
  initialFormulation,
  ingredientProfiles,
  sampleExperiments,
} from "@/data/demo";
import {
  calculateBatch,
  calculateCosts,
  calculateFormulation,
  compareFormulations,
  formatCurrency,
  formatNumber,
} from "@/lib/calculations";

export function BlueprintPreview({ className = "" }: { className?: string }) {
  return (
    <ProductSurface
      label="Product Blueprint"
      meta={initialBlueprint.code}
      className={className}
      status={<StatusIndicator label="Illustrative draft" tone="warning" />}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="technical-label uppercase text-[var(--text-secondary)]">Sample project</p>
          <h3 className="mt-1 text-[1.375rem] font-medium tracking-[-0.015em]">
            {initialBlueprint.name}
          </h3>
        </div>
        <Badge variant="sample">Sample data</Badge>
      </div>

      <p className="mt-3 max-w-[58ch] text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
        {initialBlueprint.description}
      </p>

      <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-[var(--hairline)] pt-5 sm:grid-cols-2">
        <div>
          <dt className="technical-label uppercase text-[var(--text-secondary)]">Category</dt>
          <dd className="mt-1 text-[0.875rem]">{initialBlueprint.category}</dd>
        </div>
        <div>
          <dt className="technical-label uppercase text-[var(--text-secondary)]">
            Intended audience
          </dt>
          <dd className="mt-1 text-[0.875rem]">{initialBlueprint.intendedAudience}</dd>
        </div>
      </dl>

      <div className="mt-5 border-t border-[var(--hairline)] pt-5">
        <p className="technical-label uppercase text-[var(--text-secondary)]">
          Product characteristics
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            ["Sweetness", initialBlueprint.characteristics.sweetnessTarget],
            ["Acidity", initialBlueprint.characteristics.acidityTarget],
            ["Ginger", initialBlueprint.characteristics.gingerIntensity],
            ["Carbonation", "Lightly sparkling"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-[var(--radius-sm)] bg-[var(--surface-secondary)] p-2.5">
              <p className="text-[0.75rem] text-[var(--text-secondary)]">{label}</p>
              <p className="mt-0.5 text-[0.8125rem] font-medium leading-snug">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-[var(--hairline)] pt-5">
        <p className="technical-label uppercase text-[var(--text-secondary)]">Development objectives</p>
        <ul className="mt-2.5 flex flex-col gap-1.5">
          {initialBlueprint.objectives.map((objective) => (
            <li
              key={objective}
              className="flex items-start gap-2 text-[0.875rem] text-[var(--text-secondary)]"
            >
              <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-primary" />
              {objective}
            </li>
          ))}
        </ul>
      </div>
    </ProductSurface>
  );
}

export function FormulationPreview({ className = "" }: { className?: string }) {
  const calc = calculateFormulation(initialFormulation);

  return (
    <ProductSurface
      label="Formulation Studio / Version 01"
      meta="BASE 1,000 G"
      className={className}
      status={<StatusIndicator label="Totals 100%" tone="success" />}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--hairline)]">
              <th scope="col" className="technical-label pb-2.5 font-normal uppercase text-[var(--text-secondary)]">
                Ingredient
              </th>
              <th scope="col" className="technical-label pb-2.5 text-right font-normal uppercase text-[var(--text-secondary)]">
                Quantity
              </th>
              <th scope="col" className="technical-label pb-2.5 text-right font-normal uppercase text-[var(--text-secondary)]">
                Share
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--hairline)]">
            {calc.lines.map((line) => (
              <tr key={line.id}>
                <td className="py-2.5 pr-4">
                  <span className="block text-[0.875rem]">{line.name}</span>
                  <span className="block text-[0.75rem] text-[var(--text-secondary)]">{line.role}</span>
                </td>
                <td className="tabular py-2.5 text-right text-[0.875rem]">
                  {formatNumber(line.quantity)} {line.unit}
                </td>
                <td className="tabular py-2.5 pl-4 text-right font-medium text-primary">
                  {formatNumber(line.percentage, 1)}%
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-[var(--hairline)]">
              <td className="technical-label pt-3 uppercase">Total</td>
              <td className="tabular pt-3 text-right text-[0.875rem] font-medium">
                {formatNumber(calc.totalGrams)} g
              </td>
              <td className="tabular pt-3 pl-4 text-right font-medium">
                {formatNumber(calc.totalPercentage, 1)}%
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="mt-4 text-[0.75rem] text-[var(--text-secondary)]">
        Illustrative formulation draft. Percentages are calculated by mass; no physical validation is implied.
      </p>
    </ProductSurface>
  );
}

export function IngredientPreview({ className = "" }: { className?: string }) {
  const profile = ingredientProfiles["ginger-juice"];

  return (
    <ProductSurface
      label="Ingredient Intelligence"
      meta="PROFILE 03 / 05"
      className={className}
      status={<StatusIndicator label="Descriptive context" tone="warning" />}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="technical-label uppercase text-[var(--text-secondary)]">{profile.category}</p>
          <h3 className="mt-1 text-[1.25rem] font-medium tracking-[-0.015em]">{profile.name}</h3>
        </div>
        <span className="rounded-[var(--radius-xs)] border border-hairline bg-[var(--surface-secondary)] px-2 py-1 text-[0.75rem] text-[var(--text-secondary)]">
          Sample profile
        </span>
      </div>
      <p className="mt-3 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
        {profile.functionalRole}.
      </p>
      <div className="mt-5 border-t border-[var(--hairline)] pt-4">
        <p className="technical-label uppercase text-[var(--text-secondary)]">
          Formulation considerations
        </p>
        <ul className="mt-2.5 flex flex-col gap-2">
          {profile.formulationConsiderations.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[0.875rem] leading-snug">
              <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 rounded-[var(--radius-sm)] border border-[var(--hairline)] bg-[var(--surface-secondary)] p-3">
        <p className="technical-label uppercase text-[var(--text-secondary)]">Data confidence</p>
        <p className="mt-1 text-[0.8125rem] text-[var(--text-secondary)]">{profile.sourceNote}</p>
      </div>
    </ProductSurface>
  );
}

export function CostPreview({ className = "" }: { className?: string }) {
  const batch = calculateBatch(initialFormulation, 10);
  const cost = calculateCosts({
    scaledLines: batch.lines,
    pricesPerKg: illustrativeSamplePricesPerKg,
    packagingCostPerUnit: illustrativePackagingCostPerUnit,
    additionalCostPerUnit: illustrativeAdditionalCostPerUnit,
    batchUnits: 40,
  });

  return (
    <ProductSurface
      label="Cost & Yield / Illustrative inputs"
      meta="10 L BATCH · 40 UNITS"
      className={className}
      status={<StatusIndicator label="Sample prices" tone="warning" />}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[var(--radius-sm)] bg-[var(--surface-secondary)] p-3.5">
          <p className="technical-label uppercase text-[var(--text-secondary)]">Ingredient cost</p>
          <p className="tabular mt-1 text-[1.375rem] font-medium">{formatCurrency(cost.ingredientCost)}</p>
        </div>
        <div className="rounded-[var(--radius-sm)] bg-[var(--surface-secondary)] p-3.5">
          <p className="technical-label uppercase text-[var(--text-secondary)]">Batch cost</p>
          <p className="tabular mt-1 text-[1.375rem] font-medium text-primary">
            {formatCurrency(cost.batchCost)}
          </p>
        </div>
        <div className="rounded-[var(--radius-sm)] bg-[var(--surface-secondary)] p-3.5">
          <p className="technical-label uppercase text-[var(--text-secondary)]">Estimated / unit</p>
          <p className="tabular mt-1 text-[1.375rem] font-medium">{formatCurrency(cost.costPerUnit)}</p>
        </div>
      </div>
      <div className="mt-5 space-y-2 border-t border-[var(--hairline)] pt-4">
        {batch.lines.map((line) => (
          <div key={line.id} className="flex items-center justify-between gap-4 text-[0.8125rem]">
            <span className="truncate text-[var(--text-secondary)]">{line.name}</span>
            <span className="tabular shrink-0">
              {formatNumber(line.grams)} g × {formatCurrency(illustrativeSamplePricesPerKg[line.id] ?? 0)}/kg
              <span className="ml-3 inline-block w-16 text-right font-medium">
                {formatCurrency(cost.lineCosts[line.id] ?? 0)}
              </span>
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[0.75rem] leading-relaxed text-[var(--text-secondary)]">
        Illustrative USD values entered for demonstration only — not supplier quotes, market prices or
        actual production costs. Assumes 1 kg = 1 L for batch scaling.
      </p>
    </ProductSurface>
  );
}

export function ExperimentPreview({ className = "" }: { className?: string }) {
  const experiment = sampleExperiments[0];

  return (
    <ProductSurface
      label="Experiment Lab"
      meta={experiment.id}
      className={className}
      status={<StatusIndicator label="Sample record" tone="warning" />}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="technical-label uppercase text-[var(--text-secondary)]">
            {experiment.date} · Version 01
          </p>
          <h3 className="mt-1 text-[1.125rem] font-medium">{experiment.title}</h3>
        </div>
        <Badge variant="sample">Illustrative</Badge>
      </div>
      <p className="mt-3 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
        {experiment.notes}
      </p>
      <div className="mt-5 border-t border-[var(--hairline)] pt-4">
        <p className="technical-label uppercase text-[var(--text-secondary)]">
          Sample sensory observations (1–5)
        </p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {experiment.observations.map((obs) => (
            <div key={obs.attribute}>
              <div className="flex items-center justify-between text-[0.8125rem]">
                <span>{obs.attribute}</span>
                <span className="tabular text-[var(--text-secondary)]">
                  {obs.rating}/{obs.scale}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-secondary)]">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${(obs.rating / obs.scale) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProductSurface>
  );
}

export function ComparisonPreview({ className = "" }: { className?: string }) {
  const comparison = compareFormulations(initialFormulation, comparisonFormulationV2);

  return (
    <ProductSurface
      label="Version Comparison"
      meta="V01 ↔ V02"
      className={className}
      status={<StatusIndicator label="Calculated deltas" />}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[440px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--hairline)]">
              <th scope="col" className="technical-label pb-2.5 font-normal uppercase text-[var(--text-secondary)]">
                Ingredient
              </th>
              <th scope="col" className="technical-label pb-2.5 text-right font-normal uppercase text-[var(--text-secondary)]">
                V01
              </th>
              <th scope="col" className="technical-label pb-2.5 text-right font-normal uppercase text-[var(--text-secondary)]">
                V02
              </th>
              <th scope="col" className="technical-label pb-2.5 text-right font-normal uppercase text-[var(--text-secondary)]">
                Δ share
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--hairline)]">
            {comparison.rows.map((row) => (
              <tr key={row.ingredientId}>
                <td className="py-2.5 pr-3 text-[0.875rem]">{row.name}</td>
                <td className="tabular py-2.5 text-right text-[0.875rem]">
                  {formatNumber(row.basePercentage, 1)}%
                </td>
                <td className="tabular py-2.5 text-right text-[0.875rem]">
                  {formatNumber(row.comparePercentage, 1)}%
                </td>
                <td
                  className={`tabular py-2.5 pl-3 text-right text-[0.875rem] font-medium ${
                    row.percentageDelta > 0
                      ? "text-primary"
                      : row.percentageDelta < 0
                        ? "text-[var(--warning-text)]"
                        : "text-[var(--text-secondary)]"
                  }`}
                >
                  {row.percentageDelta > 0 ? "+" : ""}
                  {formatNumber(row.percentageDelta, 1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[0.75rem] text-[var(--text-secondary)]">
        Differences are calculated from illustrative formulation data, not sensory results.
      </p>
    </ProductSurface>
  );
}
