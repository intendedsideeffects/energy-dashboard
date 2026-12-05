import { useState } from "react";
import { ResponsiveStoryAreaChart } from "./StoryAreaChart";

import { countryData, formatTWh } from "../data/energy-story";

const selectedCountries = [
  "China",
  "India",
  "Vietnam",
  "Saudi Arabia",
  "United States",
  "Brazil",
  "France",
  "Poland",
  "Germany",
  "United Kingdom",
];

const selectedCountryData = selectedCountries
  .map((name) => countryData.find((d) => d.country === name))
  .filter(Boolean);

export const CountrySmallMultiples = () => {
  const [hoveredYear, setHoveredYear] = useState(null);

  return (
    <div className="country-multiples">
      <div className="multiples-year">{hoveredYear ?? "1965–2024"}</div>

      <div className="country-grid">
        {selectedCountryData.map(({ country, values }) => {
          const activeData = values.find((d) => d.year === hoveredYear);

          return (
            <figure className="country-panel" key={country}>
              <figcaption className="country-heading">
                <span>{country}</span>
              </figcaption>

              <div className="country-chart">
                <ResponsiveStoryAreaChart
                  data={values}
                  compact
                  hoveredYear={hoveredYear}
                  onHover={setHoveredYear}
                />
              </div>

              <div className="country-values">
                {hoveredYear !== null &&
                  (activeData ? (
                    <>
                      <span className="country-fossil">
                        {formatTWh(activeData.fossil)}
                      </span>

                      <span className="country-nuclear">
                        {formatTWh(activeData.nuclear)}
                      </span>

                      <span className="country-renewable">
                        {formatTWh(activeData.renewable)}
                      </span>
                    </>
                  ) : (
                    <span>No data</span>
                  ))}
              </div>
            </figure>
          );
        })}
      </div>
    </div>
  );
};
