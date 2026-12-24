"use client";

import { Badge } from "@/components/ui/Badge";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { formulationVersions, sampleExperiments } from "@/data/demo";
import { useDemo } from "./DemoContext";

export function ExperimentsPanel() {
  const { state, activeExperiment, setActiveExperimentId, setComparisonVersions, setActiveTab } =
    useDemo();

  const linkedVersion = formulationVersions.find(
    (version) => version.id === activeExperiment.formulationVersion,
  );

  function inspectLinkedFormulation() {
    if (activeExperiment.formulationVersion === "v2") {
      setComparisonVersions(["v1", "v2"]);
      setActiveTab("compare");
    } else {
      setActiveTab("formulation");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)]">
      <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-4 sm:p-5">
        <TechnicalLabel tone="primary">SAMPLE EXPERIMENT RECORDS</TechnicalLabel>
        <p className="mt-1 text-[0.8125rem] text-[var(--text-secondary)]">
          Select a record to review its notes and example sensory observations.
        </p>
        <div role="tablist" aria-label="Sample experiment records" className="mt-4 flex flex-col gap-2">
          {sampleExperiments.map((experiment) => {
            const selected = experiment.id === state.activeExperimentId;
            return (
              <button
                key={experiment.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="experiment-record-panel"
                onClick={() => setActiveExperimentId(experiment.id)}
                className={`rounded-[var(--radius-sm)] border px-3.5 py-3.5 text-left transition-colors duration-150 ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-[var(--hairline)] bg-background hover:bg-[var(--surface-secondary)]"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="technical-label uppercase">{experiment.id}</span>
                  <span
                    className={`technical-label uppercase ${
                      selected ? "text-[var(--secondary)]/85" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {experiment.formulationVersion === "v1" ? "V01" : "V02"}
                  </span>
                </span>
                <span className="mt-2 block text-[0.875rem] font-medium leading-snug">
                  {experiment.title}
                </span>
                <span
                  className={`mt-1 block text-[0.75rem] ${
                    selected ? "text-[var(--secondary)]/85" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {experiment.date}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-[var(--radius-sm)] border border-[var(--warning)]/40 bg-accent/60 p-4">
          <TechnicalLabel tone="primary">ILLUSTRATIVE RECORDS ONLY</TechnicalLabel>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-[var(--text-secondary)]">
            These records and sensory ratings are sample data demonstrating how observations would be
            attached to a formulation version. They are not real bench experiments, customer feedback
            or laboratory results.
          </p>
        </div>
      </div>

      <div
        id="experiment-record-panel"
        role="tabpanel"
        className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <TechnicalLabel tone="primary">
              {activeExperiment.id} · {activeExperiment.date} · LINKED TO{" "}
              {activeExperiment.formulationVersion.toUpperCase()}
            </TechnicalLabel>
            <h3 className="mt-2 text-[1.5rem] tracking-[-0.015em]">{activeExperiment.title}</h3>
          </div>
          <Badge variant="sample">Sample record</Badge>
        </div>

        <dl className="mt-6 grid gap-4 border-y border-[var(--hairline)] py-5 sm:grid-cols-2">
          <div>
            <dt className="technical-label uppercase text-[var(--text-secondary)]">Formulation version</dt>
            <dd className="mt-1 text-[0.9375rem] font-medium">
              {linkedVersion?.label ?? activeExperiment.formulationVersion}
            </dd>
          </div>
          <div>
            <dt className="technical-label uppercase text-[var(--text-secondary)]">Batch details</dt>
            <dd className="mt-1 text-[0.9375rem]">{activeExperiment.batchDetails}</dd>
          </div>
        </dl>

        <div className="mt-6">
          <TechnicalLabel>RECORDED NOTES</TechnicalLabel>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
            {activeExperiment.notes}
          </p>
        </div>

        <div className="mt-8 border-t border-[var(--hairline)] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <TechnicalLabel tone="primary">EXAMPLE SENSORY OBSERVATIONS</TechnicalLabel>
            <span className="technical-label uppercase text-[var(--text-secondary)]">SCALE 1–5</span>
          </div>
          <p className="mt-1 text-[0.8125rem] text-[var(--text-secondary)]">
            Sample ratings for interface demonstration — not real tasting results.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {activeExperiment.observations.map((observation) => (
              <div key={observation.attribute}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[0.875rem] font-medium">{observation.attribute}</span>
                  <span className="tabular text-[0.8125rem] text-[var(--text-secondary)]">
                    {observation.rating} / {observation.scale}
                  </span>
                </div>
                <div
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-secondary)]"
                  role="img"
                  aria-label={`${observation.attribute}: ${observation.rating} out of ${observation.scale}`}
                >
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${(observation.rating / observation.scale) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--hairline)] pt-5">
          <button
            type="button"
            onClick={inspectLinkedFormulation}
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-primary"
          >
            {activeExperiment.formulationVersion === "v2"
              ? "Compare V01 and V02 formulations"
              : "Inspect the linked formulation"}
          </button>
        </div>
      </div>
    </div>
  );
}
