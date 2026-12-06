import { useState } from "react";
import { ResponsiveEnergyMap } from "./EnergyMap";
import { ResponsiveEnergyTimeline } from "./EnergyTimeline";
import { worldData, formatTWh } from "../data/energy-story";

export const CountryEnergyExplorer = () => {
  const [year, setYear] = useState(2024);

  const selectedData = worldData.find((d) => d.year === year);

  const formatPercentage = (value) =>
    `${((value / selectedData.total) * 100).toFixed(1)}%`;

  return (
    <figure className="energy-explorer">
      <div className="energy-map-container">
        <ResponsiveEnergyMap year={year} />

        <div className="energy-map-statistic">
          <span className="energy-map-year">{year}</span>

          <span className="energy-map-number">
            {formatTWh(selectedData.total)} TWh
          </span>

          <span className="energy-map-label">
            Global primary energy consumption
          </span>

          <div className="energy-mix">
            <div className="energy-mix-item fossil">
              <span className="energy-mix-value">
                {formatPercentage(selectedData.fossil)}
              </span>
              <span className="energy-mix-label">Fossil fuels</span>
            </div>

            <div className="energy-mix-item nuclear">
              <span className="energy-mix-value">
                {formatPercentage(selectedData.nuclear)}
              </span>
              <span className="energy-mix-label">Nuclear</span>
            </div>

            <div className="energy-mix-item renewable">
              <span className="energy-mix-value">
                {formatPercentage(selectedData.renewable)}
              </span>
              <span className="energy-mix-label">Renewables</span>
            </div>
          </div>
        </div>
      </div>

      <div className="energy-timeline-container">
        <ResponsiveEnergyTimeline year={year} onChange={setYear} />
      </div>

      <figcaption className="source">
        Circle area represents primary energy consumption. Segments show the
        energy mix. Selected countries · Our World in Data
      </figcaption>
    </figure>
  );
};
