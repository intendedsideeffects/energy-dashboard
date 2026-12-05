import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";

export const ResponsiveBarplot = (props) => {
  const chartRef = useRef(null);
  const chartSize = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <Barplot width={chartSize.width} height={chartSize.height} {...props} />
    </div>
  );
};

const Barplot = ({ width, height, data, year = 2024, color = "#4e79a7" }) => {
  if (width === 0 || height === 0) {
    return null;
  }

  const margin = {
    top: 20,
    right: 20,
    bottom: 40,
    left: 100,
  };

  const boundsWidth = width - margin.left - margin.right;
  const boundsHeight = height - margin.top - margin.bottom;

  if (boundsWidth <= 0 || boundsHeight <= 0) {
    return null;
  }

  // Filter and sort data
  const countryData = data
    .filter((d) => d.year === year && d.country !== "World")
    .sort((a, b) => b.primary_energy - a.primary_energy)
    .slice(0, 10);

  // Scales
  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(countryData, (d) => d.primary_energy)])
    .range([0, boundsWidth]);

  const yScale = d3
    .scaleBand()
    .domain(countryData.map((d) => d.country))
    .range([0, boundsHeight])
    .padding(0.25);

  // Responsive tick density
  const pixelsPerTick = 80;
  const numberOfTicks = Math.max(2, Math.floor(boundsWidth / pixelsPerTick));

  const xTicks = xScale.ticks(numberOfTicks);

  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {/* Grid lines and X-axis */}
        {xTicks.map((tick) => (
          <g key={tick} transform={`translate(${xScale(tick)}, 0)`}>
            <line y1={0} y2={boundsHeight} stroke="#dddddd" />
            <text
              y={boundsHeight + 20}
              textAnchor="middle"
              fontSize={11}
              fill="#666"
            >
              {d3.format("~s")(tick)}
            </text>
          </g>
        ))}

        {/* Bars and country labels */}
        {countryData.map((d) => (
          <g key={d.country}>
            <rect
              x={0}
              y={yScale(d.country)}
              width={xScale(d.primary_energy)}
              height={yScale.bandwidth()}
              fill={color}
            />

            <text
              x={-10}
              y={yScale(d.country) + yScale.bandwidth() / 2}
              dy="0.32em"
              textAnchor="end"
              fontSize={11}
              fill="#666"
            >
              {d.country}
            </text>
          </g>
        ))}

        {/* Unit */}
        <text x={0} y={-8} fontSize={11} fill="#666">
          TWh
        </text>
      </g>
    </svg>
  );
};
