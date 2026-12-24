"use client";

import { Badge } from "@/components/ui/Badge";
import { Field, Select, TextArea, TextInput } from "@/components/ui/Input";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { characteristicOptions } from "@/data/demo";
import { useDemo } from "./DemoContext";

export function BlueprintPanel() {
  const { state, updateCharacteristic, updateBlueprintText } = useDemo();
  const { blueprint } = state;

  return (
    <div className="space-y-8">
      <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <TechnicalLabel tone="primary">{blueprint.code} · PRODUCT BLUEPRINT</TechnicalLabel>
            <h3 className="mt-2 text-[1.625rem] tracking-[-0.02em]">{blueprint.name}</h3>
            <p className="mt-1 text-[0.875rem] text-[var(--text-secondary)]">{blueprint.category}</p>
          </div>
          <Badge variant="sample">Illustrative sample</Badge>
        </div>

        <div className="mt-6 grid gap-5 border-t border-[var(--hairline)] pt-6 sm:grid-cols-2">
          <Field id="bp-description" label="Product description">
            {(props) => (
              <TextArea
                {...props}
                value={blueprint.description}
                onChange={(event) => updateBlueprintText("description", event.target.value)}
                rows={3}
              />
            )}
          </Field>
          <Field id="bp-audience" label="Intended audience">
            {(props) => (
              <TextInput
                {...props}
                value={blueprint.intendedAudience}
                onChange={(event) => updateBlueprintText("intendedAudience", event.target.value)}
              />
            )}
          </Field>
        </div>
      </div>

      <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <TechnicalLabel tone="primary">EDITABLE PRODUCT CHARACTERISTICS</TechnicalLabel>
            <p className="mt-1 text-[0.875rem] text-[var(--text-secondary)]">
              Adjust the concept targets below. Changes stay in this browser session.
            </p>
          </div>
          <Badge variant="neutral">Concept targets only</Badge>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field id="bp-sweetness" label="Sweetness target">
            {(props) => (
              <Select
                {...props}
                value={blueprint.characteristics.sweetnessTarget}
                onChange={(event) =>
                  updateCharacteristic("sweetnessTarget", event.target.value)
                }
              >
                {characteristicOptions.sweetnessTarget.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            )}
          </Field>

          <Field id="bp-acidity" label="Acidity target">
            {(props) => (
              <Select
                {...props}
                value={blueprint.characteristics.acidityTarget}
                onChange={(event) => updateCharacteristic("acidityTarget", event.target.value)}
              >
                {characteristicOptions.acidityTarget.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            )}
          </Field>

          <Field id="bp-ginger" label="Ginger intensity">
            {(props) => (
              <Select
                {...props}
                value={blueprint.characteristics.gingerIntensity}
                onChange={(event) => updateCharacteristic("gingerIntensity", event.target.value)}
              >
                {characteristicOptions.gingerIntensity.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            )}
          </Field>

          <Field id="bp-carbonation" label="Carbonation">
            {(props) => (
              <Select
                {...props}
                value={blueprint.characteristics.carbonation}
                onChange={(event) => updateCharacteristic("carbonation", event.target.value)}
              >
                {characteristicOptions.carbonation.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            )}
          </Field>

          <Field id="bp-packaging" label="Packaging consideration" className="sm:col-span-2">
            {(props) => (
              <TextInput
                {...props}
                value={blueprint.characteristics.packaging}
                onChange={(event) => updateCharacteristic("packaging", event.target.value)}
              />
            )}
          </Field>

          <Field
            id="bp-notes"
            label="Development notes"
            hint="Distinguish ideas and hypotheses from physical observations."
            className="sm:col-span-2"
          >
            {(props) => (
              <TextArea
                {...props}
                value={blueprint.characteristics.developmentNotes}
                onChange={(event) =>
                  updateCharacteristic("developmentNotes", event.target.value)
                }
                rows={3}
              />
            )}
          </Field>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-5 sm:p-6">
          <TechnicalLabel tone="primary">DEVELOPMENT OBJECTIVES</TechnicalLabel>
          <ul className="mt-4 flex flex-col gap-3">
            {blueprint.objectives.map((objective) => (
              <li key={objective} className="flex items-start gap-2.5 text-[0.875rem] leading-snug">
                <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {objective}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-[var(--surface-secondary)] p-5 sm:p-6">
          <TechnicalLabel tone="primary">CURRENT STATUS</TechnicalLabel>
          <p className="mt-3 text-[0.9375rem] font-medium">{blueprint.status}</p>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
            This sample product has not been physically tested, validated or approved. It exists to
            demonstrate how Ingreient connects product information.
          </p>
        </div>
      </div>
    </div>
  );
}
