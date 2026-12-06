import { useRef, useMemo, useState } from "react";
import * as d3 from "d3";
import { feature } from "topojson-client";

import { useDimensions } from "../hooks/use-dimensions";
import { countryData, storyColors } from "../data/energy-story";
import { MapAnnotations } from "./MapAnnotations";

import world from "../data/world.json";

const countries = feature(world, world.objects.countries);

const countryNames = {
  "United States": "United States of America",
  "United Kingdom": "United Kingdom",
  "South Korea": "South Korea",
  Russia: "Russia",
};

const maxConsumption = d3.max(
  countryData.flatMap(({ values }) => values),
  (d) => d.total,
);

const pie = d3
  .pie()
  .sort(null)
  .value((d) => d.value);

export const EnergyMap = ({ width, height, year }) => {
  const [hoveredCountry, setHoveredCountry] = useState(null);

  const projection = useMemo(() => {
    if (!width || !height) return null;

    const geography = {
      type: "FeatureCollection",
      features: countries.features.filter(
        (d) => d.properties.name !== "Antarctica",
      ),
    };

    return d3.geoNaturalEarth1().fitExtent(
      [
        [12, 12],
        [width - 12, height - 12],
      ],
      geography,
    );
  }, [width, height]);

  if (!width || !height || !projection) return null;

  const path = d3.geoPath(projection);

  const radius = d3
    .scaleSqrt()
    .domain([0, maxConsumption])
    .range([0, Math.min(width * 0.045, height * 0.11)]);

  const selectedCountries = countryData
    .map(({ country, values }) => {
      const row = values.find((d) => d.year === year);

      const geography = countries.features.find(
        (d) => d.properties.name === (countryNames[country] ?? country),
      );

      if (!row || !geography) return null;

      return {
        ...row,
        country,
        position: projection(d3.geoCentroid(geography)),
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.total - a.total);

  return (
    <svg width={width} height={height}>
      {/* World geography */}

      <g className="map-geography">
        {countries.features
          .filter((d) => d.properties.name !== "Antarctica")
          .map((d, i) => (
            <path
              key={i}
              d={path(d)}
              fill="#DEDDD5"
              stroke="#F5F3EE"
              strokeWidth={0.5}
            />
          ))}
      </g>

      {/* Country energy mix */}

      <g>
        {selectedCountries.map((d) => {
          const r = radius(d.total);

          const segments = pie([
            {
              key: "fossil",
              value: d.fossil,
            },
            {
              key: "nuclear",
              value: d.nuclear,
            },
            {
              key: "renewable",
              value: d.renewable,
            },
          ]);

          const arc = d3.arc().innerRadius(0).outerRadius(r);

          return (
            <g
              key={d.country}
              transform={`translate(${d.position})`}
              onPointerEnter={() => setHoveredCountry(d.country)}
              onPointerLeave={() => setHoveredCountry(null)}
              opacity={
                hoveredCountry && hoveredCountry !== d.country ? 0.45 : 1
              }
            >
              {segments.map((segment) => (
                <path
                  key={segment.data.key}
                  d={arc(segment)}
                  fill={storyColors[segment.data.key]}
                  stroke="#F5F3EE"
                  strokeWidth={0.5}
                />
              ))}

              <title>
                {`${d.country}
${year}
Total: ${d3.format(",.0f")(d.total)} TWh
Fossil fuels: ${d3.format(".1%")(d.fossil / d.total)}
Nuclear: ${d3.format(".1%")(d.nuclear / d.total)}
Renewables: ${d3.format(".1%")(d.renewable / d.total)}`}
              </title>
            </g>
          );
        })}
      </g>

      {/* Historical storytelling */}

      <MapAnnotations
        width={width}
        height={height}
        year={year}
        countries={selectedCountries}
        radius={radius}
      />
    </svg>
  );
};

export const ResponsiveEnergyMap = (props) => {
  const chartRef = useRef(null);

  const { width, height } = useDimensions(chartRef);

  return (
    <div
      ref={chartRef}
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <EnergyMap width={width} height={height} {...props} />
    </div>
  );
};
