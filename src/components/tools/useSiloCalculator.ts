"use client";

import { useState, useMemo } from "react";

export interface SiloInputs {
  diameter: number;
  cylinderHeight: number;
  coneAngle: number;
  materialDensity: number;
}

export interface SiloResults {
  cylinderVolume: number;
  coneVolume: number;
  totalVolume: number;
  capacityTonnes: number;
  overallHeight: number;
  coneHeight: number;
}

const defaultInputs: SiloInputs = {
  diameter: 3.0,
  cylinderHeight: 8.0,
  coneAngle: 60,
  materialDensity: 1.5,
};

const materials: { label: string; density: number }[] = [
  { label: "Cement (OPC)", density: 1.5 },
  { label: "Cement (White)", density: 1.45 },
  { label: "Fly Ash / PFA", density: 1.0 },
  { label: "GGBS", density: 1.2 },
  { label: "Lime (Hydrated)", density: 0.5 },
  { label: "Lime (Quickite)", density: 1.0 },
  { label: "Sand (Dry)", density: 1.6 },
  { label: "Custom", density: 0 },
];

export { materials, defaultInputs };

export function useSiloCalculator() {
  const [inputs, setInputs] = useState<SiloInputs>(defaultInputs);

  const results = useMemo<SiloResults>(() => {
    const r = inputs.diameter / 2;
    const coneAngleRad = (inputs.coneAngle * Math.PI) / 180;
    const coneHeight = r / Math.tan(coneAngleRad / 2);
    const cylinderVolume = Math.PI * r * r * inputs.cylinderHeight;
    const coneVolume = (1 / 3) * Math.PI * r * r * coneHeight;
    const totalVolume = cylinderVolume + coneVolume;
    const capacityTonnes = totalVolume * inputs.materialDensity;
    const overallHeight = inputs.cylinderHeight + coneHeight;

    return {
      cylinderVolume: Math.round(cylinderVolume * 100) / 100,
      coneVolume: Math.round(coneVolume * 100) / 100,
      totalVolume: Math.round(totalVolume * 100) / 100,
      capacityTonnes: Math.round(capacityTonnes * 100) / 100,
      overallHeight: Math.round(overallHeight * 100) / 100,
      coneHeight: Math.round(coneHeight * 100) / 100,
    };
  }, [inputs]);

  function updateInput<K extends keyof SiloInputs>(
    key: K,
    value: SiloInputs[K]
  ) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  function selectMaterial(density: number) {
    if (density > 0) {
      updateInput("materialDensity", density);
    }
  }

  function reset() {
    setInputs(defaultInputs);
  }

  return { inputs, results, updateInput, selectMaterial, reset };
}