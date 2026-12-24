"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { ingredientProfiles } from "@/data/demo";
import { formatNumber } from "@/lib/calculations";
import { useDemo } from "./DemoContext";

export function IngredientPanel() {
  const { formulationCalc } = useDemo();
  const [selectedId, setSelectedId] = useState(formulationCalc.lines[0]?.id ?? "pineapple-juice");
  const profile = ingredientProfiles[selectedId];
  const line = formulationCalc.lines.find((item) => item.id === selectedId);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)]">
      <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-4 sm:p-5">
        <TechnicalLabel tone="primary">INGREDIENTS IN THIS FORMULATION</TechnicalLabel>
        <p className="mt-1 text-[0.8125rem] text-[var(--text-secondary)]">
          Select an ingredient to inspect its sample profile.
        </p>
        <div role="tablist" aria-label="Ingredient profiles" className="mt-4 flex flex-col gap-1.5">
          {formulationCalc.lines.map((item) => {
            const selected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="ingredient-profile-panel"
                onClick={() => setSelectedId(item.id)}
                className={`flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border px-3 py-3 text-left transition-colors duration-150 ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-[var(--hairline)] bg-background hover:bg-[var(--surface-secondary)]"
                }`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-[0.875rem] font-medium">{item.name}</span>
                  <span
                    className={`block truncate text-[0.75rem] ${
                      selected ? "text-[var(--secondary)]/85" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {item.role}
                  </span>
                </span>
                <span className="tabular shrink-0 text-[0.8125rem]">
                  {formatNumber(item.percentage, 1)}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="ingredient-profile-panel"
        role="tabpanel"
        className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <TechnicalLabel tone="primary">{profile.category.toUpperCase()} · SAMPLE PROFILE</TechnicalLabel>
            <h3 className="mt-2 text-[1.5rem] tracking-[-0.015em]">{profile.name}</h3>
          </div>
          <Badge variant="sample">Descriptive context</Badge>
        </div>

        {line && (
          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-[var(--radius-sm)] bg-[var(--surface-secondary)] p-4 sm:grid-cols-3">
            <div>
              <dt className="technical-label uppercase text-[var(--text-secondary)]">Current qty</dt>
              <dd className="tabular mt-1 text-[0.9375rem] font-medium">
                {formatNumber(line.quantity)} {line.unit}
              </dd>
            </div>
            <div>
              <dt className="technical-label uppercase text-[var(--text-secondary)]">Base mass</dt>
              <dd className="tabular mt-1 text-[0.9375rem] font-medium">{formatNumber(line.grams)} g</dd>
            </div>
            <div>
              <dt className="technical-label uppercase text-[var(--text-secondary)]">Formulation share</dt>
              <dd className="tabular mt-1 text-[0.9375rem] font-medium text-primary">
                {formatNumber(line.percentage, 2)}%
              </dd>
            </div>
          </dl>
        )}

        <div className="mt-6 space-y-6 border-t border-[var(--hairline)] pt-6">
          <div>
            <TechnicalLabel>COMMON USES</TechnicalLabel>
            <p className="mt-2 text-[0.9375rem] leading-relaxed">{profile.commonUses}</p>
          </div>
          <div>
            <TechnicalLabel>FUNCTIONAL ROLE</TechnicalLabel>
            <p className="mt-2 text-[0.9375rem] leading-relaxed">{profile.functionalRole}</p>
          </div>
          <div>
            <TechnicalLabel>FORMULATION CONSIDERATIONS</TechnicalLabel>
            <ul className="mt-3 flex flex-col gap-2.5">
              {profile.formulationConsiderations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]"
                >
                  <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 rounded-[var(--radius-sm)] border border-[var(--hairline)] bg-[var(--surface-secondary)] p-4">
          <TechnicalLabel tone="primary">DATA CONFIDENCE</TechnicalLabel>
          <p className="mt-1.5 text-[0.875rem] font-medium">{profile.dataConfidence}</p>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-[var(--text-secondary)]">
            {profile.sourceNote}
          </p>
        </div>
      </div>
    </div>
  );
}
