import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";
import { data } from "../data/energy";

export const globalEnergy = data
  .filter((d) => d.country === "World")
  .map((d) => ({
    year: d.year,
    fossil: d.coal + d.oil + d.gas,
    nuclear: d.nuclear,
    renewable: d.hydro + d.solar + d.wind + d.biofuel + d.other_renewable,
  }))
  .sort((a, b) => a.year - b.year);

const keys = ["fossil", "nuclear", "renewable"];

const colors = {
  fossil: "#292c2b",
  nuclear: "#bcbcb5",
  renewable: "#397f79",
};

const GlobalEnergyChart = ({ width, height }) => {
  const margin = {
    top: 24,
    right: 12,
    bottom: 32,
    left: width < 500 ? 48 : 76,
  };

  const boundsWidth = width - margin.left - margin.right;
  const boundsHeight = height - margin.top - margin.bottom;

  if (boundsWidth <= 0 || boundsHeight <= 0) return null;

  const series = d3.stack().keys(keys)(globalEnergy);

  const maxEnergy = d3.max(
    globalEnergy,
    (d) => d.fossil + d.nuclear + d.renewable,
  );

  const xScale = d3
    .scaleLinear()
    .domain(d3.extent(globalEnergy, (d) => d.year))
    .range([0, boundsWidth]);

  const yScale = d3
    .scaleLinear()
    .domain([0, maxEnergy])
    .nice(6)
    .range([boundsHeight, 0]);

  const areaGenerator = d3
    .area()
    .x((d) => xScale(d.data.year))
    .y0((d) => yScale(d[0]))
    .y1((d) => yScale(d[1]));

  const xTicks =
    boundsWidth < 400 ? [1965, 2000, 2024] : [1965, 1980, 2000, 2024];

  const yTicks = [0, 40000, 80000, 120000, 160000];

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Global primary energy consumption by source from 1965 to 2024"
    >
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {/* Unit */}
        <text x={0} y={-12} className="chart-axis-label">
          TWh
        </text>

        {/* Horizontal grid */}
        {yTicks.map((tick) => (
          <g key={tick}>
            <line
              x1={0}
              x2={boundsWidth}
              y1={yScale(tick)}
              y2={yScale(tick)}
              stroke="var(--grid)"
              strokeWidth={0.6}
              strokeOpacity={0.55}
            />

            <text
              x={-10}
              y={yScale(tick)}
              textAnchor="end"
              dominantBaseline="middle"
              className="chart-axis-label"
            >
              {width < 500 ? d3.format("~s")(tick) : d3.format(",")(tick)}
            </text>
          </g>
        ))}

        {/* Stacked areas */}
        {series.map((layer) => (
          <path
            key={layer.key}
            d={areaGenerator(layer)}
            fill={colors[layer.key]}
          />
        ))}

        {/* X axis */}
        {xTicks.map((tick, i) => (
          <text
            key={tick}
            x={xScale(tick)}
            y={boundsHeight + 22}
            textAnchor={
              i === 0 ? "start" : i === xTicks.length - 1 ? "end" : "middle"
            }
            className="chart-axis-label"
          >
            {tick}
          </text>
        ))}
      </g>
    </svg>
  );
};

export const ResponsiveGlobalEnergyChart = (props) => {
  const chartRef = useRef(null);

  const { width, height } = useDimensions(chartRef);

  console.log("Chart dimensions:", width, height);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <GlobalEnergyChart width={width} height={height} {...props} />
    </div>
  );
};
