"use client";

import { Badge } from "@/components/ui/Badge";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { DEMO_DENSITY_KG_PER_LITER, formatNumber } from "@/lib/calculations";
import { useDemo } from "./DemoContext";

const batchPresets = [1, 5, 10, 25, 50];

export function FormulationPanel() {
  const {
    state,
    formulationCalc,
    batchCalc,
    updateIngredientQuantity,
    updateIngredientUnit,
    setBatchLiters,
  } = useDemo();

  return (
    <div className="space-y-8">
      <section className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <TechnicalLabel tone="primary">FORMULATION / VERSION 01 — EDITABLE BASE</TechnicalLabel>
            <h3 className="mt-2 text-[1.375rem] tracking-[-0.015em]">
              Ingredient quantities and percentages
            </h3>
            <p className="mt-1 text-[0.875rem] text-[var(--text-secondary)]">
              Change any quantity or mass unit. Percentages recalculate by mass from the values you enter.
            </p>
          </div>
          <Badge variant={formulationCalc.totalsTo100 ? "primary" : "warning"}>
            {formulationCalc.totalsTo100 ? "Totals 100%" : "Calculated from inputs"}
          </Badge>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--hairline)]">
                <th scope="col" className="technical-label pb-3 font-normal uppercase text-[var(--text-secondary)]">
                  Ingredient
                </th>
                <th scope="col" className="technical-label pb-3 font-normal uppercase text-[var(--text-secondary)]">
                  Role
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Quantity
                </th>
                <th scope="col" className="technical-label pb-3 font-normal uppercase text-[var(--text-secondary)]">
                  Unit
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Mass (g)
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Share
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--hairline)]">
              {formulationCalc.lines.map((line) => (
                <tr key={line.id}>
                  <td className="py-3 pr-4 text-[0.875rem] font-medium">{line.name}</td>
                  <td className="py-3 pr-4 text-[0.8125rem] text-[var(--text-secondary)]">
                    {line.role}
                  </td>
                  <td className="py-3 pl-2 text-right">
                    <label className="sr-only" htmlFor={`qty-${line.id}`}>
                      Quantity for {line.name}
                    </label>
                    <input
                      id={`qty-${line.id}`}
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      value={line.quantity}
                      onChange={(event) => {
                        const parsed = event.target.value === "" ? 0 : Number(event.target.value);
                        updateIngredientQuantity(line.id, parsed);
                      }}
                      className="tabular min-h-9 w-24 rounded-[var(--radius-xs)] border border-hairline bg-background px-2.5 py-1.5 text-right text-[0.875rem] focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]"
                    />
                  </td>
                  <td className="py-3 pl-3">
                    <label className="sr-only" htmlFor={`unit-${line.id}`}>
                      Mass unit for {line.name}
                    </label>
                    <select
                      id={`unit-${line.id}`}
                      value={line.unit}
                      onChange={(event) =>
                        updateIngredientUnit(line.id, event.target.value as "g" | "kg")
                      }
                      className="rounded-[var(--radius-xs)] border border-hairline bg-background px-2 py-1.5 text-[0.8125rem] focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <option value="g">g</option>
                      <option value="kg">kg</option>
                    </select>
                  </td>
                  <td className="tabular py-3 pl-3 text-right text-[0.875rem]">
                    {formatNumber(line.grams)}
                  </td>
                  <td className="tabular py-3 pl-4 text-right text-[0.875rem] font-medium text-primary">
                    {formatNumber(line.percentage, 2)}%
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-[var(--hairline)]">
                <td className="technical-label pt-3 uppercase" colSpan={4}>
                  Total base mass
                </td>
                <td className="tabular pt-3 text-right text-[0.875rem] font-medium">
                  {formatNumber(formulationCalc.totalGrams)} g
                </td>
                <td className="tabular pt-3 pl-4 text-right text-[0.875rem] font-medium">
                  {formatNumber(formulationCalc.totalPercentage, 2)}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="mt-4 text-[0.75rem] leading-relaxed text-[var(--text-secondary)]">
          Switching between g and kg converts the same mass without changing its percentage share.
          Sample formulation data only — percentages do not constitute physical validation.
        </p>
      </section>

      <section className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <TechnicalLabel tone="primary">BATCH SCALING</TechnicalLabel>
            <h3 className="mt-2 text-[1.375rem] tracking-[-0.015em]">Scale to a target batch</h3>
            <p className="mt-1 max-w-[62ch] text-[0.875rem] text-[var(--text-secondary)]">
              Scaled quantities are derived from the base formulation and your target batch volume.
              Demonstration assumption: <strong>1 kg = 1 L</strong>; no ingredient-specific densities are invented.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {batchPresets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setBatchLiters(preset)}
                aria-pressed={state.batchLiters === preset}
                className={`tabular min-h-9 rounded-[var(--radius-xs)] border px-3 py-1.5 text-[0.8125rem] transition-colors duration-150 ${
                  state.batchLiters === preset
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-hairline bg-background hover:border-primary"
                }`}
              >
                {preset} L
              </button>
            ))}
            <div className="flex items-center gap-2">
              <label htmlFor="batch-liters" className="technical-label uppercase text-[var(--text-secondary)]">
                Custom
              </label>
              <input
                id="batch-liters"
                type="number"
                min="0"
                step="0.5"
                inputMode="decimal"
                value={state.batchLiters}
                onChange={(event) =>
                  setBatchLiters(event.target.value === "" ? 0 : Number(event.target.value))
                }
                className="tabular min-h-9 w-24 rounded-[var(--radius-xs)] border border-hairline bg-background px-2.5 py-1.5 text-right text-[0.875rem] focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]"
              />
              <span className="text-[0.8125rem] text-[var(--text-secondary)]">L</span>
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--hairline)]">
                <th scope="col" className="technical-label pb-2.5 font-normal uppercase text-[var(--text-secondary)]">
                  Ingredient
                </th>
                <th scope="col" className="technical-label pb-2.5 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Base (g)
                </th>
                <th scope="col" className="technical-label pb-2.5 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Scaled (g)
                </th>
                <th scope="col" className="technical-label pb-2.5 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Scaled (kg)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--hairline)]">
              {batchCalc.lines.map((line) => (
                <tr key={line.id}>
                  <td className="py-2.5 pr-4 text-[0.875rem]">{line.name}</td>
                  <td className="tabular py-2.5 text-right text-[0.875rem] text-[var(--text-secondary)]">
                    {formatNumber(formulationCalc.lines.find((base) => base.id === line.id)?.grams ?? 0)}
                  </td>
                  <td className="tabular py-2.5 text-right text-[0.875rem] font-medium">
                    {formatNumber(line.grams)}
                  </td>
                  <td className="tabular py-2.5 pl-4 text-right text-[0.875rem]">
                    {formatNumber(line.grams / 1000, 3)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-[var(--hairline)]">
                <td className="technical-label pt-3 uppercase">
                  Target batch · {formatNumber(state.batchLiters, 2)} L
                </td>
                <td className="tabular pt-3 text-right text-[0.875rem] text-[var(--text-secondary)]">
                  {formatNumber(formulationCalc.totalGrams)} g
                </td>
                <td className="tabular pt-3 text-right text-[0.875rem] font-medium">
                  {formatNumber(batchCalc.totalGrams)}
                </td>
                <td className="tabular pt-3 pl-4 text-right text-[0.875rem]">
                  {formatNumber(batchCalc.totalGrams / 1000, 3)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="mt-4 text-[0.75rem] text-[var(--text-secondary)]">
          Scale factor: {formatNumber(batchCalc.scaleFactor, 3)}× · Density assumption:{" "}
          {DEMO_DENSITY_KG_PER_LITER} kg/L for demonstration arithmetic only.
        </p>
      </section>
    </div>
  );
}
