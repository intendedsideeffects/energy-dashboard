import { useState } from "react";
import { ResponsiveEnergyMap } from "./EnergyMap";
import { ResponsiveEnergyTimeline } from "./EnergyTimeline";
import { worldData, storyColors } from "../data/energy-story";

export const CountryEnergyExplorer = () => {
  const [year, setYear] = useState(2024);

  const selected = worldData.find((d) => d.year === year);

  const energyMix = [
    { key: "fossil", label: "Fossil fuels" },
    { key: "nuclear", label: "Nuclear" },
    { key: "renewable", label: "Renewables" },
  ];

  return (
    <figure className="energy-explorer">
      <div className="hero-content">
        <div className="eyebrow">Global energy / 1965–2024</div>

        <h1>
          Our fossil
          <br />
          world
        </h1>

        <div className="hero-story">
          <p>
            Despite decades of investment in renewable energy, we consume more
            than three times as much fossil energy as we did in 1965.
          </p>

          <p>
            Are we really moving away from fossil fuels, or are we simply adding
            new sources of energy?
          </p>
        </div>

        <div className="hero-interaction">
          <p className="hero-instruction">
            Drag the timeline to explore sixty years of global energy
            consumption.
          </p>

          <div className="hero-selected-year">{year}</div>

          <div className="energy-timeline-container">
            <ResponsiveEnergyTimeline year={year} onChange={setYear} />
          </div>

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
        </div>
      </div>

      <div className="hero-map">
        <div className="energy-map-container">
          <ResponsiveEnergyMap year={year} />
        </div>

        <figcaption className="hero-map-caption">
          Circle size represents energy consumption. Colours show the energy
          mix.
          <br />
          Selected countries · Our World in Data
        </figcaption>
      </div>
    </figure>
  );
};
