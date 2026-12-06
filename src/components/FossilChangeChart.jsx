import { useRef, useState } from "react";
import * as d3 from "d3";

import { useDimensions } from "../hooks/use-dimensions";
import { countryData, worldData, storyColors } from "../data/energy-story";

const years = worldData.map((d) => d.year);

const formatChange = d3.format("+,.0f");

const getChanges = (startYear, endYear) => {
  return countryData
    .map(({ country, values }) => {
      const start = values.find((d) => d.year === startYear);
      const end = values.find((d) => d.year === endYear);

      if (!start || !end) return null;

      return {
        country,
        change: end.fossil - start.fossil,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.change - a.change);
};

export const FossilChangeChart = ({ width, height, data }) => {
  if (!width || !height || !data.length) return null;

  const compact = width < 600;

  const margin = {
    top: 44,
    right: compact ? 48 : 80,
    bottom: 40,
    left: compact ? 105 : 155,
  };

  const boundsWidth = Math.max(1, width - margin.left - margin.right);

  const boundsHeight = Math.max(1, height - margin.top - margin.bottom);

  const minChange = Math.min(
    0,
    d3.min(data, (d) => d.change),
  );

  const maxChange = Math.max(
    0,
    d3.max(data, (d) => d.change),
  );

  const xScale = d3
    .scaleLinear()
    .domain([minChange || -1, maxChange || 1])
    .nice()
    .range([0, boundsWidth]);

  const yScale = d3
    .scaleBand()
    .domain(data.map((d) => d.country))
    .range([0, boundsHeight])
    .padding(0.35);

  const zero = xScale(0);

  const ticks = xScale.ticks(compact ? 3 : 6);

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Change in fossil energy consumption by country"
    >
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {/* Grid and axis */}

        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={xScale(tick)}
              x2={xScale(tick)}
              y1={0}
              y2={boundsHeight}
              stroke="#C9CBC4"
              strokeWidth={0.6}
            />

            <text
              x={xScale(tick)}
              y={boundsHeight + 22}
              textAnchor="middle"
              className="fossil-change-axis"
            >
              {d3.format("~s")(tick)}
            </text>
          </g>
        ))}

        {/* Zero line */}

        <line
          x1={zero}
          x2={zero}
          y1={-8}
          y2={boundsHeight}
          stroke="#777972"
          strokeWidth={1}
        />

        {/* Country labels and bars */}

        {data.map((d) => {
          const y = yScale(d.country);
          const barHeight = yScale.bandwidth();

          const negative = d.change < 0;

          const color = negative ? storyColors.renewable : storyColors.fossil;

          const endX = xScale(d.change);

          return (
            <g key={d.country}>
              <text
                x={-12}
                y={y + barHeight / 2}
                dominantBaseline="middle"
                textAnchor="end"
                className="fossil-country-label"
              >
                {d.country}
              </text>

              <rect
                x={Math.min(zero, endX)}
                y={y}
                width={Math.abs(endX - zero)}
                height={barHeight}
                fill={color}
              />

              <text
                x={endX + (negative ? -6 : 6)}
                y={y + barHeight / 2}
                dominantBaseline="middle"
                textAnchor={negative ? "end" : "start"}
                fill={color}
                className="fossil-change-value"
              >
                {formatChange(d.change)}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const ResponsiveFossilChangeChart = (props) => {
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
      <FossilChangeChart width={width} height={height} {...props} />
    </div>
  );
};

export const FossilChangeExplorer = () => {
  const [startYear, setStartYear] = useState(2000);
  const [endYear, setEndYear] = useState(2024);

  const data = getChanges(startYear, endYear);

  return (
    <figure className="fossil-change-figure">
      <div className="fossil-change-controls">
        <label>
          From
          <select
            value={startYear}
            onChange={(event) => setStartYear(Number(event.target.value))}
          >
            {years
              .filter((year) => year < endYear)
              .map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
          </select>
        </label>

        <label>
          To
          <select
            value={endYear}
            onChange={(event) => setEndYear(Number(event.target.value))}
          >
            {years
              .filter((year) => year > startYear)
              .map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
          </select>
        </label>
      </div>

      <div className="fossil-change-legend">
        <span className="fossil-decrease">Decrease</span>

        <span className="fossil-increase">Increase</span>
      </div>

      <div
        className="fossil-change-chart"
        style={{
          height: Math.max(240, data.length * 30 + 84),
        }}
      >
        <ResponsiveFossilChangeChart data={data} />
      </div>

      <figcaption className="source">
        Change in fossil primary energy consumption between
        {` ${startYear} and ${endYear}`} · TWh
      </figcaption>
    </figure>
  );
};
