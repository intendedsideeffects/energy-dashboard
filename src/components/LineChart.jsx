import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";
import { energyColors } from "../data/energy-config";

const renewableKeys = ["hydro", "solar", "wind", "biofuel", "other_renewable"];

export const ResponsiveLineChart = (props) => {
  const chartRef = useRef(null);
  const chartSize = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <LineChart width={chartSize.width} height={chartSize.height} {...props} />
    </div>
  );
};

const LineChart = ({ width, height, data }) => {
  if (width === 0 || height === 0) {
    return null;
  }

  const margin = {
    top: 20,
    right: 20,
    bottom: 40,
    left: 65,
  };

  const boundsWidth = width - margin.left - margin.right;
  const boundsHeight = height - margin.top - margin.bottom;

  if (boundsWidth <= 0 || boundsHeight <= 0) {
    return null;
  }

  // Filter data
  const worldData = data
    .filter((d) => d.country === "World")
    .sort((a, b) => a.year - b.year);

  // Scales
  const xScale = d3
    .scaleLinear()
    .domain(d3.extent(worldData, (d) => d.year))
    .range([0, boundsWidth]);

  const yScale = d3
    .scaleLinear()
    .domain([
      0,
      d3.max(worldData, (d) => d3.max(renewableKeys, (key) => d[key])),
    ])
    .range([boundsHeight, 0])
    .nice();

  // Responsive tick density
  const pixelsPerTick = 80;

  const numberOfTicks = Math.max(2, Math.floor(boundsWidth / pixelsPerTick));

  const xTicks = xScale.ticks(numberOfTicks);
  const yTicks = yScale.ticks(5);

  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {/* Y-axis grid lines and labels */}
        {yTicks.map((tick) => (
          <g key={tick} transform={`translate(0, ${yScale(tick)})`}>
            <line x1={0} x2={boundsWidth} stroke="#dddddd" />

            <text
              x={-10}
              dy="0.32em"
              textAnchor="end"
              fontSize={11}
              fill="#666"
            >
              {d3.format("~s")(tick)}
            </text>
          </g>
        ))}

        {/* Renewable energy lines */}
        {renewableKeys.map((key) => {
          const lineGenerator = d3
            .line()
            .x((d) => xScale(d.year))
            .y((d) => yScale(d[key]));

          return (
            <path
              key={key}
              d={lineGenerator(worldData)}
              fill="none"
              stroke={energyColors[key]}
              strokeWidth={2}
            />
          );
        })}

        {/* X-axis */}
        {xTicks.map((tick) => (
          <g
            key={tick}
            transform={`translate(${xScale(tick)}, ${boundsHeight})`}
          >
            <line y1={0} y2={5} stroke="#999" />

            <text y={20} textAnchor="middle" fontSize={11} fill="#666">
              {tick}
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
