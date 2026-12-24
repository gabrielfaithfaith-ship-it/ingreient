"use client";

import {
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  FlaskConical,
  Gauge,
  GitCompareArrows,
  Layers,
  Leaf,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { ctaLabels } from "@/config/brand";
import { formatCurrency, formatNumber } from "@/lib/calculations";
import { BlueprintPanel } from "./BlueprintPanel";
import { ComparisonPanel } from "./ComparisonPanel";
import { CostsPanel } from "./CostsPanel";
import { DemoProvider, useDemo, type DemoTab } from "./DemoContext";
import { ExperimentsPanel } from "./ExperimentsPanel";
import { FormulationPanel } from "./FormulationPanel";
import { IngredientPanel } from "./IngredientPanel";
import { ReportPanel } from "./ReportPanel";

const tabs: {
  id: DemoTab;
  label: string;
  shortLabel: string;
  icon: typeof Layers;
}[] = [
  { id: "blueprint", label: "Product Blueprint", shortLabel: "Blueprint", icon: Layers },
  { id: "formulation", label: "Formulation Studio", shortLabel: "Formulation", icon: Gauge },
  { id: "ingredients", label: "Ingredient Details", shortLabel: "Ingredients", icon: Leaf },
  { id: "costs", label: "Cost & Yield", shortLabel: "Costs", icon: ClipboardList },
  { id: "experiments", label: "Experiment Lab", shortLabel: "Experiments", icon: FlaskConical },
  { id: "compare", label: "Version Comparison", shortLabel: "Comparison", icon: GitCompareArrows },
  { id: "report", label: "Development Report", shortLabel: "Report", icon: ClipboardList },
];

function WorkspaceShell() {
  const {
    state,
    activeTab,
    setActiveTab,
    statusMessage,
    formulationCalc,
    costCalc,
    resetDemo,
  } = useDemo();

  return (
    <div id="workspace" className="scroll-mt-20 border-t border-[var(--hairline)] bg-background">
      <div className="border-b border-[var(--hairline)] bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="technical-label uppercase text-secondary">
              DEMO WORKSPACE — SAMPLE PROJECT
            </span>
            <span className="hidden h-3 w-px bg-white/25 sm:inline-block" />
            <span className="text-[0.8125rem] text-[var(--secondary)]/85">
              {state.blueprint.code} · {state.blueprint.name}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[0.8125rem] text-[var(--secondary)]/85 hover:text-primary-foreground"
            >
              <ArrowLeft aria-hidden="true" size={14} strokeWidth={1.8} />
              Back to website
            </Link>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-[var(--radius-xs)] border border-white/25 px-2.5 py-1 text-[0.8125rem] text-primary-foreground transition-colors duration-150 hover:bg-white/10"
            >
              <RotateCcw aria-hidden="true" size={13} strokeWidth={1.8} />
              Reset demo
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="border-b border-[var(--hairline)] bg-[var(--surface-secondary)] lg:border-b-0 lg:border-r">
          <div className="hidden p-6 lg:block">
            <TechnicalLabel tone="primary">PROJECT / TL-DEMO-001</TechnicalLabel>
            <h2 className="mt-2 text-[1.0625rem] font-medium leading-snug">
              {state.blueprint.name}
            </h2>
            <p className="mt-2 text-[0.75rem] leading-relaxed text-[var(--text-secondary)]">
              {state.blueprint.status}
            </p>
            <div className="mt-5 border-t border-[var(--hairline)] pt-4">
              <TechnicalLabel>CURRENT SNAPSHOT</TechnicalLabel>
              <dl className="mt-3 space-y-2.5 text-[0.8125rem]">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-[var(--text-secondary)]">Base mass</dt>
                  <dd className="tabular font-medium">
                    {formatNumber(formulationCalc.totalGrams)} g
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-[var(--text-secondary)]">Batch target</dt>
                  <dd className="tabular font-medium">{formatNumber(state.batchLiters, 2)} L</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-[var(--text-secondary)]">Batch cost</dt>
                  <dd className="tabular font-medium">{formatCurrency(costCalc.batchCost)}</dd>
                </div>
              </dl>
              <p className="mt-3 text-[0.6875rem] leading-relaxed text-[var(--text-secondary)]">
                Illustrative local calculations only.
              </p>
            </div>
          </div>

          <nav aria-label="Demo workspace sections" className="p-3 sm:p-4 lg:pt-2">
            <TechnicalLabel className="hidden px-2 pb-2 lg:block">WORKSPACE MODULES</TechnicalLabel>
            <div className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-pressed={selected}
                    className={`flex shrink-0 items-center gap-2.5 rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-[0.875rem] transition-colors duration-150 lg:w-full ${
                      selected
                        ? "bg-primary font-medium text-primary-foreground"
                        : "text-foreground hover:bg-surface"
                    }`}
                  >
                    <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
                    <span className="lg:hidden">{tab.shortLabel}</span>
                    <span className="hidden lg:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="hidden border-t border-[var(--hairline)] p-6 lg:block">
            <Badge variant="sample">Sample data</Badge>
            <p className="mt-3 text-[0.75rem] leading-relaxed text-[var(--text-secondary)]">
              No account, no simulated AI generation. Every value is calculated locally from the
              visible inputs.
            </p>
            <ButtonLink href="/contact" variant="outline" size="sm" className="mt-4 w-full">
              {ctaLabels.contactTeam}
              <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
            </ButtonLink>
          </div>
        </aside>

        <div className="min-w-0 px-5 py-7 sm:px-8 sm:py-9">
          {statusMessage && (
            <div
              role="status"
              className="mb-6 rounded-[var(--radius-sm)] border border-[var(--hairline)] bg-secondary/60 px-4 py-3 text-[0.875rem] text-primary"
            >
              {statusMessage}
            </div>
          )}

          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--hairline)] pb-5">
            <div>
              <TechnicalLabel tone="primary">
                MODULE {String(tabs.findIndex((tab) => tab.id === activeTab) + 1).padStart(2, "0")} / 07
              </TechnicalLabel>
              <h2 className="mt-1.5 text-[clamp(1.5rem,2.3vw,2rem)] tracking-[-0.02em]">
                {tabs.find((tab) => tab.id === activeTab)?.label}
              </h2>
            </div>
            <Badge variant="warning">Illustrative sample project</Badge>
          </div>

          {activeTab === "blueprint" && <BlueprintPanel />}
          {activeTab === "formulation" && <FormulationPanel />}
          {activeTab === "ingredients" && <IngredientPanel />}
          {activeTab === "costs" && <CostsPanel />}
          {activeTab === "experiments" && <ExperimentsPanel />}
          {activeTab === "compare" && <ComparisonPanel />}
          {activeTab === "report" && <ReportPanel />}

          <div className="no-print mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)] pt-5">
            <p className="text-[0.8125rem] text-[var(--text-secondary)]">
              Want to discuss Ingreient access for your own product development?
            </p>
            <ButtonLink href="/contact" size="sm">
              {ctaLabels.contactTeam}
              <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DemoWorkspace() {
  return (
    <DemoProvider>
      <WorkspaceShell />
    </DemoProvider>
  );
}
