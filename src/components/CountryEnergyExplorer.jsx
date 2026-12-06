import { useState } from "react";

import { ResponsiveEnergyMap } from "./EnergyMap";
import { ResponsiveEnergyTimeline } from "./EnergyTimeline";
import { worldData, storyColors, formatTWh } from "../data/energy-story";

const energyMix = [
  { key: "fossil", label: "Fossil fuels" },
  { key: "nuclear", label: "Nuclear" },
  { key: "renewable", label: "Renewables" },
];

export const CountryEnergyExplorer = () => {
  const [year, setYear] = useState(2024);

  const selected = worldData.find((d) => d.year === year);

  return (
    <figure className="energy-explorer">
      <div className="explorer-header">
        <div className="explorer-year">{year}</div>

        {selected && (
          <div className="explorer-total">
            <span>{formatTWh(selected.total)} TWh</span>
            <span>Global energy consumption</span>
          </div>
        )}
      </div>

      <div className="energy-map-container">
        <ResponsiveEnergyMap year={year} />
      </div>

      <div className="explorer-timeline">
        <div className="energy-timeline-container">
          <ResponsiveEnergyTimeline year={year} onChange={setYear} />
        </div>

        <p className="explorer-instruction">Drag the timeline to explore.</p>
      </div>

      {selected && (
        <div className="explorer-energy-mix">
          {energyMix.map(({ key, label }) => (
            <div
              key={key}
              className="explorer-energy-mix-item"
              style={{
                color: key === "nuclear" ? "#777972" : storyColors[key],
              }}
            >
              <span className="explorer-energy-mix-value">
                {((selected[key] / selected.total) * 100).toFixed(1)}%
              </span>

              <span className="explorer-energy-mix-label">{label}</span>
            </div>
          ))}
        </div>
      )}

      <figcaption className="source">
        Circle area represents national primary energy consumption. Colours
        indicate energy sources. Selected countries.
      </figcaption>
    </figure>
  );
};
