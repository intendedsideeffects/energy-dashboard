import { useState } from "react";

import { ResponsiveEnergyMap } from "./EnergyMap";
import { ResponsiveEnergyTimeline } from "./EnergyTimeline";
import { worldData, storyColors } from "../data/energy-story";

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
      <div className="hero-content">
        <div className="hero-interaction">
          <div className="hero-selected-year">{year}</div>

          <div className="energy-timeline-container">
            <ResponsiveEnergyTimeline year={year} onChange={setYear} />
          </div>

          <p className="hero-instruction">Drag the timeline to explore.</p>

          {selected && (
            <div className="hero-energy-mix">
              {energyMix.map(({ key, label }) => (
                <div
                  key={key}
                  className="hero-energy-mix-item"
                  style={{
                    color: key === "nuclear" ? "#777972" : storyColors[key],
                  }}
                >
                  <span className="hero-energy-mix-value">
                    {((selected[key] / selected.total) * 100).toFixed(1)}%
                  </span>

                  <span className="hero-energy-mix-label">{label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="hero-map">
        <div className="energy-map-container">
          <ResponsiveEnergyMap year={year} />
        </div>
      </div>

      <figcaption className="hero-map-caption">
        Circle area represents national primary energy consumption. Colours
        indicate energy sources.
      </figcaption>
    </figure>
  );
};
