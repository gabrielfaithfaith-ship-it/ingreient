"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  createInitialDemoState,
  formulationVersions,
  illustrativeAdditionalCostPerUnit,
  illustrativePackagingCostPerUnit,
  illustrativeSamplePricesPerKg,
  sampleExperiments,
  type BlueprintState,
  type DemoState,
  type IngredientUnit,
} from "@/data/demo";
import {
  calculateBatch,
  calculateCosts,
  calculateFormulation,
  compareFormulations,
  toGrams,
} from "@/lib/calculations";

export type DemoTab =
  | "blueprint"
  | "formulation"
  | "ingredients"
  | "costs"
  | "experiments"
  | "compare"
  | "report";

type DemoContextValue = {
  state: DemoState;
  activeTab: DemoTab;
  setActiveTab: (tab: DemoTab) => void;
  statusMessage: string | null;
  formulationCalc: ReturnType<typeof calculateFormulation>;
  batchCalc: ReturnType<typeof calculateBatch>;
  costCalc: ReturnType<typeof calculateCosts>;
  comparison: ReturnType<typeof compareFormulations>;
  activeExperiment: (typeof sampleExperiments)[number];
  updateCharacteristic: (
    key: keyof BlueprintState["characteristics"],
    value: string,
  ) => void;
  updateBlueprintText: (
    key: "description" | "intendedAudience",
    value: string,
  ) => void;
  updateIngredientQuantity: (id: string, quantity: number) => void;
  updateIngredientUnit: (id: string, unit: IngredientUnit) => void;
  setBatchLiters: (liters: number) => void;
  setPricePerKg: (id: string, value: number | null) => void;
  setPackagingCost: (value: number | null) => void;
  setAdditionalCost: (value: number | null) => void;
  loadSamplePrices: () => void;
  clearPrices: () => void;
  setActiveExperimentId: (id: string) => void;
  setComparisonVersions: (pair: [string, string]) => void;
  resetDemo: () => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(() => createInitialDemoState());
  const [activeTab, setActiveTab] = useState<DemoTab>("blueprint");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const formulationCalc = useMemo(
    () => calculateFormulation(state.formulation),
    [state.formulation],
  );
  const batchCalc = useMemo(
    () => calculateBatch(state.formulation, state.batchLiters),
    [state.formulation, state.batchLiters],
  );
  const costCalc = useMemo(
    () =>
      calculateCosts({
        scaledLines: batchCalc.lines,
        pricesPerKg: state.pricesPerKg,
        packagingCostPerUnit: state.packagingCostPerUnit,
        additionalCostPerUnit: state.additionalCostPerUnit,
        batchUnits: state.batchLiters * 1000 / 250,
      }),
    [
      batchCalc.lines,
      state.pricesPerKg,
      state.packagingCostPerUnit,
      state.additionalCostPerUnit,
      state.batchLiters,
    ],
  );

  const selectedVersions = useMemo(() => {
    const find = (id: string) => formulationVersions.find((v) => v.id === id) ?? formulationVersions[0];
    return [find(state.comparisonVersions[0]), find(state.comparisonVersions[1])] as const;
  }, [state.comparisonVersions]);

  const comparison = useMemo(
    () => compareFormulations(selectedVersions[0].line, selectedVersions[1].line),
    [selectedVersions],
  );

  const activeExperiment =
    sampleExperiments.find((exp) => exp.id === state.activeExperimentId) ?? sampleExperiments[0];

  function onChange() {
    if (statusMessage) setStatusMessage(null);
  }

  function updateCharacteristic(
    key: keyof BlueprintState["characteristics"],
    value: string,
  ) {
    onChange();
    setState((previous) => ({
      ...previous,
      blueprint: {
        ...previous.blueprint,
        characteristics: { ...previous.blueprint.characteristics, [key]: value },
      },
    }));
  }

  function updateBlueprintText(
    key: "description" | "intendedAudience",
    value: string,
  ) {
    onChange();
    setState((previous) => ({
      ...previous,
      blueprint: { ...previous.blueprint, [key]: value },
    }));
  }

  function updateIngredientQuantity(id: string, quantity: number) {
    onChange();
    const safe = Number.isFinite(quantity) && quantity >= 0 ? quantity : 0;
    setState((previous) => ({
      ...previous,
      formulation: previous.formulation.map((line) =>
        line.id === id ? { ...line, quantity: safe } : line,
      ),
    }));
  }

  /** Convert between g and kg while preserving the same mass, so percentages stay consistent. */
  function updateIngredientUnit(id: string, unit: IngredientUnit) {
    onChange();
    setState((previous) => ({
      ...previous,
      formulation: previous.formulation.map((line) => {
        if (line.id !== id || line.unit === unit) return line;
        const grams = toGrams(line.quantity, line.unit);
        return { ...line, unit, quantity: unit === "kg" ? grams / 1000 : grams };
      }),
    }));
  }

  function setBatchLiters(liters: number) {
    onChange();
    setState((previous) => ({
      ...previous,
      batchLiters: Number.isFinite(liters) && liters >= 0 ? liters : 0,
    }));
  }

  function setPricePerKg(id: string, value: number | null) {
    onChange();
    setState((previous) => ({
      ...previous,
      pricesPerKg: { ...previous.pricesPerKg, [id]: value },
    }));
  }

  function setPackagingCost(value: number | null) {
    onChange();
    setState((previous) => ({ ...previous, packagingCostPerUnit: value }));
  }

  function setAdditionalCost(value: number | null) {
    onChange();
    setState((previous) => ({ ...previous, additionalCostPerUnit: value }));
  }

  function loadSamplePrices() {
    onChange();
    setState((previous) => ({
      ...previous,
      pricesPerKg: { ...illustrativeSamplePricesPerKg },
      packagingCostPerUnit: illustrativePackagingCostPerUnit,
      additionalCostPerUnit: illustrativeAdditionalCostPerUnit,
    }));
    setStatusMessage("Illustrative sample prices loaded. These are demonstration inputs only.");
  }

  function clearPrices() {
    onChange();
    setState((previous) => ({
      ...previous,
      pricesPerKg: Object.fromEntries(previous.formulation.map((line) => [line.id, null])),
      packagingCostPerUnit: null,
      additionalCostPerUnit: null,
    }));
    setStatusMessage("All demonstration prices cleared.");
  }

  function setActiveExperimentId(id: string) {
    onChange();
    setState((previous) => ({ ...previous, activeExperimentId: id }));
  }

  function setComparisonVersions(pair: [string, string]) {
    onChange();
    setState((previous) => ({ ...previous, comparisonVersions: pair }));
  }

  function resetDemo() {
    setState(createInitialDemoState());
    setActiveTab("blueprint");
    setStatusMessage("Demo reset to its original sample state.");
  }

  return (
    <DemoContext.Provider
      value={{
        state,
        activeTab,
        setActiveTab,
        statusMessage,
        formulationCalc,
        batchCalc,
        costCalc,
        comparison,
        activeExperiment,
        updateCharacteristic,
        updateBlueprintText,
        updateIngredientQuantity,
        updateIngredientUnit,
        setBatchLiters,
        setPricePerKg,
        setPackagingCost,
        setAdditionalCost,
        loadSamplePrices,
        clearPrices,
        setActiveExperimentId,
        setComparisonVersions,
        resetDemo,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo must be used inside DemoProvider");
  return value;
}
