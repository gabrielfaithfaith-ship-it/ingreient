"use client";

import { Badge } from "@/components/ui/Badge";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { formulationVersions, sampleExperiments } from "@/data/demo";
import { formatNumber } from "@/lib/calculations";
import { useDemo } from "./DemoContext";

export function ComparisonPanel() {
  const { state, comparison, setComparisonVersions } = useDemo();
  const [baseId, compareId] = state.comparisonVersions;
  const baseVersion =
    formulationVersions.find((version) => version.id === baseId) ?? formulationVersions[0];
  const compareVersion =
    formulationVersions.find((version) => version.id === compareId) ?? formulationVersions[1];

  function changeBase(next: string) {
    setComparisonVersions([next, next === compareId ? (next === "v1" ? "v2" : "v1") : compareId]);
  }

  function changeCompare(next: string) {
    setComparisonVersions([next === baseId ? (next === "v1" ? "v2" : "v1") : baseId, next]);
  }

  const baseExperiment = sampleExperiments.find(
    (experiment) => experiment.formulationVersion === baseVersion.id,
  );
  const compareExperiment = sampleExperiments.find(
    (experiment) => experiment.formulationVersion === compareVersion.id,
  );

  return (
    <div className="space-y-8">
      <section className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <TechnicalLabel tone="primary">VERSION COMPARISON / CALCULATED DELTAS</TechnicalLabel>
            <h3 className="mt-2 text-[1.375rem] tracking-[-0.015em]">
              Compare two illustrative formulations
            </h3>
            <p className="mt-1 max-w-[62ch] text-[0.875rem] text-[var(--text-secondary)]">
              Differences are calculated from the selected sample formulations by mass and percentage
              share. They are not sensory or performance results.
            </p>
          </div>
          <Badge variant="neutral">Deterministic arithmetic</Badge>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="compare-base" className="technical-label uppercase text-[var(--text-secondary)]">
              Base version
            </label>
            <select
              id="compare-base"
              value={baseVersion.id}
              onChange={(event) => changeBase(event.target.value)}
              className="mt-2 w-full rounded-[var(--radius-sm)] border border-hairline bg-background px-3.5 py-2.5 text-[0.9375rem] focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]"
            >
              {formulationVersions.map((version) => (
                <option key={version.id} value={version.id}>
                  {version.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-[0.75rem] text-[var(--text-secondary)]">{baseVersion.summary}</p>
          </div>
          <div>
            <label htmlFor="compare-target" className="technical-label uppercase text-[var(--text-secondary)]">
              Comparison version
            </label>
            <select
              id="compare-target"
              value={compareVersion.id}
              onChange={(event) => changeCompare(event.target.value)}
              className="mt-2 w-full rounded-[var(--radius-sm)] border border-hairline bg-background px-3.5 py-2.5 text-[0.9375rem] focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]"
            >
              {formulationVersions.map((version) => (
                <option key={version.id} value={version.id}>
                  {version.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-[0.75rem] text-[var(--text-secondary)]">{compareVersion.summary}</p>
          </div>
        </div>

        <div className="mt-7 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--hairline)]">
                <th scope="col" className="technical-label pb-3 font-normal uppercase text-[var(--text-secondary)]">
                  Ingredient
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Base (g)
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Comparison (g)
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Δ mass
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Base share
                </th>
                <th scope="col" className="technical-label pb-3 text-right font-normal uppercase text-[var(--text-secondary)]">
                  Δ share
                </th>
                <th scope="col" className="technical-label pb-3 font-normal uppercase text-[var(--text-secondary)]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--hairline)]">
              {comparison.rows.map((row) => (
                <tr key={row.ingredientId}>
                  <td className="py-3 pr-4 text-[0.875rem] font-medium">{row.name}</td>
                  <td className="tabular py-3 text-right text-[0.875rem] text-[var(--text-secondary)]">
                    {formatNumber(row.baseGrams)}
                  </td>
                  <td className="tabular py-3 text-right text-[0.875rem]">
                    {formatNumber(row.compareGrams)}
                  </td>
                  <td
                    className={`tabular py-3 text-right text-[0.875rem] font-medium ${
                      row.gramDelta > 0
                        ? "text-primary"
                        : row.gramDelta < 0
                          ? "text-[var(--warning-text)]"
                          : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {row.gramDelta > 0 ? "+" : ""}
                    {formatNumber(row.gramDelta)}
                  </td>
                  <td className="tabular py-3 text-right text-[0.875rem] text-[var(--text-secondary)]">
                    {formatNumber(row.basePercentage, 2)}%
                  </td>
                  <td
                    className={`tabular py-3 text-right text-[0.875rem] font-medium ${
                      row.percentageDelta > 0
                        ? "text-primary"
                        : row.percentageDelta < 0
                          ? "text-[var(--warning-text)]"
                          : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {row.percentageDelta > 0 ? "+" : ""}
                    {formatNumber(row.percentageDelta, 2)}%
                  </td>
                  <td className="py-3 pl-4">
                    <span className="technical-label uppercase text-[var(--text-secondary)]">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-[var(--hairline)]">
                <td className="technical-label pt-3 uppercase">Total base mass</td>
                <td className="tabular pt-3 text-right text-[0.875rem] font-medium">
                  {formatNumber(comparison.baseTotalGrams)} g
                </td>
                <td className="tabular pt-3 text-right text-[0.875rem] font-medium">
                  {formatNumber(comparison.compareTotalGrams)} g
                </td>
                <td className="tabular pt-3 text-right text-[0.875rem]" colSpan={3}>
                  Δ {formatNumber(comparison.compareTotalGrams - comparison.baseTotalGrams)} g
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <section className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-[var(--surface-secondary)] p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <TechnicalLabel tone="primary">LINKED SAMPLE OBSERVATIONS</TechnicalLabel>
            <p className="mt-1 text-[0.8125rem] text-[var(--text-secondary)]">
              Kept separate from the calculated differences above. Sample ratings only.
            </p>
          </div>
          <Badge variant="sample">Not physical results</Badge>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { version: baseVersion, experiment: baseExperiment },
            { version: compareVersion, experiment: compareExperiment },
          ].map(({ version, experiment }, index) => (
            <div key={`${version.id}-${index}`} className="rounded-[var(--radius-sm)] border border-[var(--hairline)] bg-surface p-4">
              <p className="technical-label uppercase text-primary">{version.label}</p>
              {experiment ? (
                <>
                  <p className="mt-2 text-[0.875rem] font-medium">{experiment.id} · {experiment.date}</p>
                  <dl className="mt-3 space-y-2">
                    {experiment.observations.map((observation) => (
                      <div
                        key={observation.attribute}
                        className="flex items-baseline justify-between gap-3 text-[0.8125rem]"
                      >
                        <dt className="text-[var(--text-secondary)]">{observation.attribute}</dt>
                        <dd className="tabular font-medium">
                          {observation.rating}/{observation.scale}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : (
                <p className="mt-2 text-[0.8125rem] text-[var(--text-secondary)]">
                  No sample experiment record is linked to this version.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
