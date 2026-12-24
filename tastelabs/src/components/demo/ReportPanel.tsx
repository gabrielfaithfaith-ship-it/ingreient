"use client";

import { Check, Copy, Printer } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { sampleExperiments, validationRequirements } from "@/data/demo";
import { formatCurrency, formatNumber } from "@/lib/calculations";
import { useDemo } from "./DemoContext";

export function ReportPanel() {
  const { state, formulationCalc, batchCalc, costCalc } = useDemo();
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const { blueprint } = state;
  const units = (state.batchLiters * 1000) / 250;

  const reportText = [
    "DEMO WORKSPACE — SAMPLE PROJECT",
    `${blueprint.code}: ${blueprint.name}`,
    `Status: ${blueprint.status}`,
    "",
    "PRODUCT BLUEPRINT",
    blueprint.description,
    `Intended audience: ${blueprint.intendedAudience}`,
    `Sweetness: ${blueprint.characteristics.sweetnessTarget}`,
    `Acidity: ${blueprint.characteristics.acidityTarget}`,
    `Ginger: ${blueprint.characteristics.gingerIntensity}`,
    `Carbonation: ${blueprint.characteristics.carbonation}`,
    `Packaging: ${blueprint.characteristics.packaging}`,
    "",
    "FORMULATION (BASE)",
    ...formulationCalc.lines.map(
      (line) =>
        `${line.name}: ${formatNumber(line.quantity)} ${line.unit} (${formatNumber(line.grams)} g, ${formatNumber(line.percentage, 2)}%)`,
    ),
    `Total: ${formatNumber(formulationCalc.totalGrams)} g`,
    "",
    `BATCH SCALING (${formatNumber(state.batchLiters, 2)} L, assumption 1 kg = 1 L)`,
    ...batchCalc.lines.map((line) => `${line.name}: ${formatNumber(line.grams)} g`),
    "",
    "ILLUSTRATIVE COSTS (USD)",
    `Ingredient cost: ${formatCurrency(costCalc.ingredientCost)}`,
    `Packaging: ${formatCurrency(costCalc.packagingCost)}`,
    `Additional production: ${formatCurrency(costCalc.additionalCost)}`,
    `Estimated batch cost: ${formatCurrency(costCalc.batchCost)}`,
    `Estimated cost per 250 ml unit: ${formatCurrency(costCalc.costPerUnit)} (${formatNumber(units, 0)} units)`,
    costCalc.isComplete
      ? "All demonstration price inputs supplied."
      : `Incomplete: ${costCalc.missingPriceCount} ingredient price(s) and/or production inputs missing.`,
    "",
    "SAMPLE EXPERIMENT RECORDS (NOT PHYSICAL RESULTS)",
    ...sampleExperiments.map((experiment) => `${experiment.id} (${experiment.formulationVersion}): ${experiment.title}`),
    "",
    "OUTSTANDING VALIDATION REQUIREMENTS",
    ...validationRequirements.map((requirement) => `- ${requirement}`),
    "",
    "All sample data is illustrative. No physical testing, safety, shelf-life, allergen or regulatory validation has been performed.",
  ].join("\n");

  async function copyReport() {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-6">
        <div>
          <TechnicalLabel tone="primary">DEVELOPMENT REPORT</TechnicalLabel>
          <p className="mt-1 text-[0.875rem] text-[var(--text-secondary)]">
            Compiled from the current sample project state, including your edits.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" onClick={copyReport}>
            {copied ? (
              <>
                <Check aria-hidden="true" size={15} strokeWidth={1.8} />
                Copied
              </>
            ) : (
              <>
                <Copy aria-hidden="true" size={15} strokeWidth={1.8} />
                Copy report text
              </>
            )}
          </Button>
          <Button type="button" size="sm" onClick={() => window.print()}>
            <Printer aria-hidden="true" size={15} strokeWidth={1.8} />
            Print report
          </Button>
        </div>
        {copyFailed && (
          <p role="alert" className="mt-3 text-[0.8125rem] text-[var(--warning-text)]">
            Clipboard access was unavailable. Use Print report to retain a copy, or select the text
            in the report below.
          </p>
        )}
      </div>

      <article className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline)] pb-6">
          <div>
            <TechnicalLabel tone="primary">DEMO WORKSPACE — SAMPLE PROJECT</TechnicalLabel>
            <h3 className="mt-2 text-[1.75rem] tracking-[-0.02em]">{blueprint.name}</h3>
            <p className="mt-1 text-[0.875rem] text-[var(--text-secondary)]">
              {blueprint.code} · {blueprint.category}
            </p>
          </div>
          <Badge variant="sample">Illustrative report</Badge>
        </div>

        <section className="mt-7">
          <TechnicalLabel tone="primary">01 / PRODUCT BLUEPRINT</TechnicalLabel>
          <p className="mt-2 text-[0.9375rem] leading-relaxed">{blueprint.description}</p>
          <dl className="mt-4 grid gap-4 border-t border-[var(--hairline)] pt-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Intended audience", blueprint.intendedAudience],
              ["Sweetness target", blueprint.characteristics.sweetnessTarget],
              ["Acidity target", blueprint.characteristics.acidityTarget],
              ["Ginger intensity", blueprint.characteristics.gingerIntensity],
              ["Carbonation", blueprint.characteristics.carbonation],
              ["Packaging", blueprint.characteristics.packaging],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="technical-label uppercase text-[var(--text-secondary)]">{label}</dt>
                <dd className="mt-1 text-[0.875rem] leading-snug">{value || "Not entered"}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 rounded-[var(--radius-sm)] bg-[var(--surface-secondary)] p-3 text-[0.8125rem] leading-relaxed text-[var(--text-secondary)]">
            Development notes: {blueprint.characteristics.developmentNotes || "None entered."}
          </p>
        </section>

        <section className="mt-8 border-t border-[var(--hairline)] pt-7">
          <TechnicalLabel tone="primary">02 / FORMULATION &amp; BATCH</TechnicalLabel>
          <p className="mt-1 text-[0.875rem] text-[var(--text-secondary)]">
            Base formulation and quantities scaled to {formatNumber(state.batchLiters, 2)} L
            (demonstration assumption: 1 kg = 1 L).
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--hairline)]">
                  <th scope="col" className="technical-label pb-2 font-normal uppercase text-[var(--text-secondary)]">
                    Ingredient
                  </th>
                  <th scope="col" className="technical-label pb-2 text-right font-normal uppercase text-[var(--text-secondary)]">
                    Base
                  </th>
                  <th scope="col" className="technical-label pb-2 text-right font-normal uppercase text-[var(--text-secondary)]">
                    Share
                  </th>
                  <th scope="col" className="technical-label pb-2 text-right font-normal uppercase text-[var(--text-secondary)]">
                    Scaled ({formatNumber(state.batchLiters, 2)} L)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {formulationCalc.lines.map((line, index) => {
                  const scaled = batchCalc.lines[index];
                  return (
                    <tr key={line.id}>
                      <td className="py-2.5 pr-3 text-[0.875rem]">{line.name}</td>
                      <td className="tabular py-2.5 text-right text-[0.875rem]">
                        {formatNumber(line.quantity)} {line.unit}
                      </td>
                      <td className="tabular py-2.5 text-right text-[0.875rem]">
                        {formatNumber(line.percentage, 2)}%
                      </td>
                      <td className="tabular py-2.5 pl-4 text-right text-[0.875rem] font-medium">
                        {formatNumber(scaled?.grams ?? 0)} g
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-[var(--hairline)]">
                  <td className="technical-label pt-2.5 uppercase">Total</td>
                  <td className="tabular pt-2.5 text-right text-[0.875rem] font-medium">
                    {formatNumber(formulationCalc.totalGrams)} g
                  </td>
                  <td className="tabular pt-2.5 text-right text-[0.875rem] font-medium">
                    {formatNumber(formulationCalc.totalPercentage, 2)}%
                  </td>
                  <td className="tabular pt-2.5 pl-4 text-right text-[0.875rem] font-medium">
                    {formatNumber(batchCalc.totalGrams)} g
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        <section className="mt-8 border-t border-[var(--hairline)] pt-7">
          <TechnicalLabel tone="primary">03 / ILLUSTRATIVE COST SUMMARY</TechnicalLabel>
          <p className="mt-1 text-[0.875rem] text-[var(--text-secondary)]">
            Based only on the demonstration prices entered in Cost &amp; Yield. Not supplier quotes or
            production estimates.
          </p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Ingredient cost", formatCurrency(costCalc.ingredientCost)],
              ["Packaging", formatCurrency(costCalc.packagingCost)],
              ["Additional production", formatCurrency(costCalc.additionalCost)],
              ["Estimated batch cost", formatCurrency(costCalc.batchCost)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[var(--radius-sm)] bg-[var(--surface-secondary)] p-3.5">
                <dt className="technical-label uppercase text-[var(--text-secondary)]">{label}</dt>
                <dd className="tabular mt-1 text-[1.125rem] font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 border-t border-[var(--hairline)] pt-4">
            <span className="technical-label uppercase text-[var(--text-secondary)]">
              Estimated cost per 250 ml unit ({formatNumber(units, 0)} units)
            </span>
            <span className="tabular text-[1.5rem] font-medium text-primary">
              {formatCurrency(costCalc.costPerUnit)}
            </span>
          </div>
          {!costCalc.isComplete && (
            <p className="mt-3 text-[0.8125rem] text-[var(--text-secondary)]">
              Incomplete inputs: {costCalc.missingPriceCount} ingredient price(s) missing
              {state.packagingCostPerUnit === null || state.additionalCostPerUnit === null
                ? " plus packaging or additional production inputs"
                : ""}
              . Only supplied values are included.
            </p>
          )}
        </section>

        <section className="mt-8 border-t border-[var(--hairline)] pt-7">
          <TechnicalLabel tone="primary">04 / SAMPLE EXPERIMENT RECORDS</TechnicalLabel>
          <p className="mt-1 text-[0.875rem] text-[var(--text-secondary)]">
            Illustrative entries showing how physical and sensory data would be associated with a
            formulation version. Not real results.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {sampleExperiments.map((experiment) => (
              <div
                key={experiment.id}
                className="rounded-[var(--radius-sm)] border border-[var(--hairline)] p-4"
              >
                <p className="technical-label uppercase text-primary">
                  {experiment.id} · {experiment.formulationVersion.toUpperCase()} · {experiment.date}
                </p>
                <p className="mt-1.5 text-[0.875rem] font-medium">{experiment.title}</p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-[var(--text-secondary)]">
                  {experiment.observations
                    .map((observation) => `${observation.attribute} ${observation.rating}/${observation.scale}`)
                    .join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 border-t border-[var(--hairline)] pt-7">
          <TechnicalLabel tone="primary">05 / OUTSTANDING VALIDATION REQUIREMENTS</TechnicalLabel>
          <ul className="mt-3 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {validationRequirements.map((requirement) => (
              <li
                key={requirement}
                className="flex items-start gap-3 py-3 text-[0.875rem] leading-relaxed"
              >
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--warning)]" />
                {requirement}
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-[var(--radius-sm)] border border-[var(--warning)]/40 bg-accent/60 p-3.5 text-[0.8125rem] leading-relaxed">
            This report contains illustrative development sample data only. It does not certify food
            safety, shelf life, allergen status or regulatory compliance, and no physical experiments
            or sensory panels have been conducted on this sample project.
          </p>
        </section>
      </article>
    </div>
  );
}
