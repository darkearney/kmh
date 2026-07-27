"use client";

import {
  useSiloCalculator,
  materials,
} from "./useSiloCalculator";

export default function SiloCalculator() {
  const { inputs, results, updateInput, selectMaterial, reset } =
    useSiloCalculator();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Inputs */}
      <div>
        <h2 className="text-lg font-semibold text-navy mb-6">
          Silo Parameters
        </h2>

        <div className="space-y-5">
          {/* Material select */}
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              Material Type
            </label>
            <select
              value={
                materials.find((m) => m.density === inputs.materialDensity)
                  ?.label || "Custom"
              }
              onChange={(e) => {
                const mat = materials.find((m) => m.label === e.target.value);
                if (mat && mat.density > 0) selectMaterial(mat.density);
              }}
              className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber bg-white cursor-pointer"
            >
              {materials.map((m) => (
                <option key={m.label} value={m.label}>
                  {m.label}
                  {m.density > 0 ? ` (${m.density} t/m³)` : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Diameter slider */}
          <InputSlider
            label="Silo Diameter"
            unit="m"
            value={inputs.diameter}
            min={2.0}
            max={5.0}
            step={0.1}
            onChange={(v) => updateInput("diameter", v)}
          />

          {/* Cylinder height slider */}
          <InputSlider
            label="Cylinder Height"
            unit="m"
            value={inputs.cylinderHeight}
            min={3.0}
            max={18.0}
            step={0.5}
            onChange={(v) => updateInput("cylinderHeight", v)}
          />

          {/* Cone angle slider */}
          <InputSlider
            label="Cone Half-Angle"
            unit="°"
            value={inputs.coneAngle}
            min={45}
            max={75}
            step={1}
            onChange={(v) => updateInput("coneAngle", v)}
          />

          {/* Bulk density — editable for custom */}
          <InputSlider
            label="Bulk Density"
            unit="t/m³"
            value={inputs.materialDensity}
            min={0.3}
            max={2.5}
            step={0.05}
            onChange={(v) => updateInput("materialDensity", v)}
          />

          <button
            onClick={reset}
            className="text-sm text-slate-500 hover:text-navy transition-colors cursor-pointer"
          >
            Reset to defaults
          </button>
        </div>
      </div>

      {/* Results */}
      <div>
        <h2 className="text-lg font-semibold text-navy mb-6">Results</h2>

        {/* Primary result */}
        <div className="bg-navy rounded-lg p-6 mb-6 text-center">
          <p className="text-sm text-slate-400">Storage Capacity</p>
          <p className="text-4xl font-bold text-amber mt-1">
            {results.capacityTonnes.toFixed(1)}
            <span className="text-lg text-slate-300 ml-1">tonnes</span>
          </p>
          <p className="text-sm text-slate-400 mt-2">
            {results.totalVolume.toFixed(1)} m³ total volume
          </p>
        </div>

        {/* Breakdown */}
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-200">
              <ResultRow
                label="Cylinder Volume"
                value={`${results.cylinderVolume.toFixed(1)} m³`}
              />
              <ResultRow
                label="Cone Volume"
                value={`${results.coneVolume.toFixed(1)} m³`}
              />
              <ResultRow
                label="Total Volume"
                value={`${results.totalVolume.toFixed(1)} m³`}
                highlight
              />
              <ResultRow
                label="Capacity (weight)"
                value={`${results.capacityTonnes.toFixed(1)} tonnes`}
                highlight
              />
              <ResultRow
                label="Cone Height"
                value={`${results.coneHeight.toFixed(2)} m`}
              />
              <ResultRow
                label="Overall Height"
                value={`${results.overallHeight.toFixed(2)} m`}
              />
              <ResultRow
                label="Diameter"
                value={`${inputs.diameter.toFixed(1)} m`}
              />
            </tbody>
          </table>
        </div>

        {/* Disclaimer */}
        <p className="mt-4 text-xs text-slate-400">
          These calculations are indicative. Actual silo capacity depends on
          material flow characteristics, cone geometry, and filling method.
          Contact us for a detailed specification.
        </p>

        {/* CTA */}
        <div className="mt-6 bg-slate-50 rounded-lg border border-slate-200 p-5">
          <p className="text-sm font-semibold text-navy">
            Need a silo for this capacity?
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {"Send us your requirements and we'll come back with a proposal."}
          </p>
          
        <a    href="/contact"
            className="mt-3 inline-flex items-center px-4 py-2 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light transition-colors duration-150"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </div>
  );
}

/* ============================================
   Sub-components
   ============================================ */

function InputSlider({
  label,
  unit,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="text-sm font-medium text-navy">{label}</label>
        <span className="text-sm font-mono font-medium text-navy">
          {value.toFixed(step < 1 ? (step < 0.1 ? 2 : 1) : 0)} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber"
      />
      <div className="flex justify-between text-xs text-slate-400 mt-0.5">
        <span>
          {min} {unit}
        </span>
        <span>
          {max} {unit}
        </span>
      </div>
    </div>
  );
}

function ResultRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <tr className={highlight ? "bg-amber/5" : ""}>
      <td className="px-4 py-2.5 text-slate-600">{label}</td>
      <td
        className={`px-4 py-2.5 text-right font-mono ${
          highlight ? "font-semibold text-navy" : "text-slate-700"
        }`}
      >
        {value}
      </td>
    </tr>
  );
}