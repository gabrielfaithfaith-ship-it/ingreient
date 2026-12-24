"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { formatCurrency, formatNumber } from "@/lib/calculations";
import { useDemo } from "./DemoContext";

export function CostsPanel() {
  const {
    state,
    batchCalc,
    costCalc,
    statusMessage,
    setPricePerKg,
    setPackagingCost,
    setAdditionalCost,
    loadSamplePrices,
    clearPrices,
  } = useDemo();

  const units = (state.batchLiters * 1000) / 250;

  function parseOptionalPrice(raw: string): number | null {
    if (raw.trim() === "") return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
  }

  return (
    <div className="space-y-8">
      {statusMessage && (
        <div role="status" className="rounded-[var(--radius-sm)] border border-[var(--hairline)] bg-secondary/60 px-4 py-3 text-[0.875rem] text-primary">
          {statusMessage}
        </div>
      )}

      <section className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <TechnicalLabel tone="primary">COST &amp; YIELD / SUPPLIED INPUTS</TechnicalLabel>
            <h3 className="mt-2 text-[1.375rem] tracking-[-0.015em]">
              Enter your own demonstration prices
            </h3>
            <p className="mt-1 max-w-[64ch] text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
              No market prices are pre-filled. Enter illustrative USD values to see local calculations,
              or load the clearly labelled sample prices to explore a complete example.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" onClick={loadSamplePrices}>
              Load illustrative sample prices
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={clearPrices}>
              Clear prices
            </Button>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--hairline)]">
                <th scope="col" className="technical-label pb-3 font-normal uppercase text-[var(--text-secondary)]">
                  Ingredient
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Scaled mass
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Price (USD / kg)
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Ingredient cost
                </th>
                <th scope="col" className="technical-label pb-3 font-normal uppercase text-[var(--text-secondary)]">
                  Input status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--hairline)]">
              {batchCalc.lines.map((line) => {
                const price = state.pricesPerKg[line.id];
                const lineCost = costCalc.lineCosts[line.id];
                return (
                  <tr key={line.id}>
                    <td className="py-3 pr-4 text-[0.875rem] font-medium">{line.name}</td>
                    <td className="tabular py-3 text-right text-[0.875rem] text-[var(--text-secondary)]">
                      {formatNumber(line.grams)} g
                    </td>
                    <td className="py-3 pl-4 text-right">
                      <label className="sr-only" htmlFor={`price-${line.id}`}>
                        Illustrative USD per kg price for {line.name}
                      </label>
                      <input
                        id={`price-${line.id}`}
                        type="number"
                        min="0"
                        step="0.01"
                        inputMode="decimal"
                        placeholder="—"
                        value={price ?? ""}
                        onChange={(event) => setPricePerKg(line.id, parseOptionalPrice(event.target.value))}
                        className="tabular min-h-9 w-28 rounded-[var(--radius-xs)] border border-hairline bg-background px-2.5 py-1.5 text-right text-[0.875rem] placeholder:text-muted focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]"
                      />
                    </td>
                    <td className="tabular py-3 pl-4 text-right text-[0.875rem] font-medium">
                      {lineCost === null ? (
                        <span className="text-[var(--text-secondary)]">—</span>
                      ) : (
                        formatCurrency(lineCost)
                      )}
                    </td>
                    <td className="py-3 pl-4">
                      {lineCost === null ? (
                        <Badge variant="warning">Missing price</Badge>
                      ) : (
                        <span className="technical-label uppercase text-[var(--success)]">Supplied</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-5 border-t border-[var(--hairline)] pt-6 sm:grid-cols-2">
          <div>
            <TechnicalLabel tone="primary">PACKAGING COST PER UNIT (USD)</TechnicalLabel>
            <label className="sr-only" htmlFor="packaging-cost">
              Illustrative packaging cost per 250 ml unit in USD
            </label>
            <input
              id="packaging-cost"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              placeholder="—"
              value={state.packagingCostPerUnit ?? ""}
              onChange={(event) => setPackagingCost(parseOptionalPrice(event.target.value))}
              className="tabular mt-2 w-40 rounded-[var(--radius-sm)] border border-hairline bg-background px-3 py-2 text-[0.9375rem] placeholder:text-muted focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]"
            />
          </div>
          <div>
            <TechnicalLabel tone="primary">ADDITIONAL PRODUCTION COST PER UNIT (USD)</TechnicalLabel>
            <label className="sr-only" htmlFor="additional-cost">
              Illustrative additional production cost per 250 ml unit in USD
            </label>
            <input
              id="additional-cost"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              placeholder="—"
              value={state.additionalCostPerUnit ?? ""}
              onChange={(event) => setAdditionalCost(parseOptionalPrice(event.target.value))}
              className="tabular mt-2 w-40 rounded-[var(--radius-sm)] border border-hairline bg-background px-3 py-2 text-[0.9375rem] placeholder:text-muted focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]"
            />
          </div>
        </div>
      </section>

      <section className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <TechnicalLabel tone="primary">CALCULATED OUTPUT</TechnicalLabel>
            <h3 className="mt-2 text-[1.375rem] tracking-[-0.015em]">
              Batch cost summary · {formatNumber(state.batchLiters, 2)} L /{" "}
              {formatNumber(units, 0)} × 250 ml units
            </h3>
          </div>
          <Badge variant={costCalc.isComplete ? "primary" : "warning"}>
            {costCalc.isComplete ? "All inputs supplied" : "Partial — inputs missing"}
          </Badge>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Ingredient cost", formatCurrency(costCalc.ingredientCost)],
            ["Packaging", formatCurrency(costCalc.packagingCost)],
            ["Additional production", formatCurrency(costCalc.additionalCost)],
            ["Estimated batch cost", formatCurrency(costCalc.batchCost)],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-[var(--radius-sm)] bg-[var(--surface-secondary)] p-4"
            >
              <p className="technical-label uppercase text-[var(--text-secondary)]">{label}</p>
              <p className="tabular mt-2 text-[1.375rem] font-medium text-foreground">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-t border-[var(--hairline)] pt-5">
          <div>
            <p className="technical-label uppercase text-[var(--text-secondary)]">
              Estimated cost per 250 ml unit
            </p>
            <p className="mt-1 text-[0.8125rem] text-[var(--text-secondary)]">
              Derived from the entered demonstration inputs only.
            </p>
          </div>
          <p className="tabular text-[2rem] font-medium tracking-[-0.02em] text-primary">
            {formatCurrency(costCalc.costPerUnit)}
          </p>
        </div>

        {!costCalc.isComplete && (
          <p className="mt-5 rounded-[var(--radius-sm)] border border-[var(--warning)]/40 bg-accent/60 p-3 text-[0.8125rem] leading-relaxed">
            {costCalc.missingPriceCount > 0
              ? `${costCalc.missingPriceCount} ingredient price${costCalc.missingPriceCount === 1 ? "" : "s"} still missing. `
              : ""}
            {(state.packagingCostPerUnit === null || state.additionalCostPerUnit === null) &&
              "Packaging or additional production input still missing. "}
            Totals shown above only include the inputs you have supplied.
          </p>
        )}

        <p className="mt-4 text-[0.75rem] leading-relaxed text-[var(--text-secondary)]">
          All USD values are illustrative demonstration inputs — not supplier quotes, market prices or
          actual production costs. Batch assumes 250 ml units and 1 kg = 1 L for scaling. Yield loss,
          labour, overhead and taxes are not modelled.
        </p>
      </section>
    </div>
  );
}
