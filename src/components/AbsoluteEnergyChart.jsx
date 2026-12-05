import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";
import { colors, formatNumber } from "../data/energy-summary";

const AbsoluteEnergyChart = ({ width, height, data }) => {
  if (!width || !height) return null;

  const margin = {
    top: 35,
    right: width < 500 ? 65 : 100,
    bottom: 30,
    left: width < 500 ? 48 : 70,
  };

  const boundsWidth = width - margin.left - margin.right;

  const boundsHeight = height - margin.top - margin.bottom;

  if (boundsWidth <= 0 || boundsHeight <= 0) {
    return null;
  }

  const groups = [
    {
      key: "renewable",
      label: "Renewables",
      color: colors.renewable,
    },
    {
      key: "fossil",
      label: "Fossil fuels",
      color: colors.fossil,
    },
  ];

  const maxValue = d3.max(data.flatMap((d) => [d.fossil, d.renewable]));

  const xScale = d3.scaleLinear().domain([0, maxValue]).range([0, boundsWidth]);

  const groupScale = d3
    .scaleBand()
    .domain(groups.map((d) => d.key))
    .range([0, boundsHeight])
    .paddingInner(0.4);

  const yearScale = d3
    .scaleBand()
    .domain(data.map((d) => d.year))
    .range([0, groupScale.bandwidth()])
    .paddingInner(0.2);

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Absolute fossil and renewable energy consumption in 1965 and 2024"
    >
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {groups.map((group) => (
          <g
            key={group.key}
            transform={`translate(0, ${groupScale(group.key)})`}
          >
            <text
              x={0}
              y={-14}
              className="energy-group-label"
              fill={group.color}
            >
              {group.label}
            </text>

            {data.map((d, index) => {
              const value = d[group.key];
              const y = yearScale(d.year);
              const barHeight = yearScale.bandwidth();

              return (
                <g key={d.year}>
                  <text
                    x={-14}
                    y={y + barHeight / 2}
                    textAnchor="end"
                    dominantBaseline="middle"
                    className="chart-year"
                  >
                    {d.year}
                  </text>

                  <rect
                    x={0}
                    y={y}
                    width={xScale(value)}
                    height={barHeight}
                    fill={group.color}
                    opacity={index === 0 ? 0.45 : 1}
                  >
                    <title>
                      {d.year}: {formatNumber(value)} TWh
                    </title>
                  </rect>

                  <text
                    x={xScale(value) + 10}
                    y={y + barHeight / 2}
                    dominantBaseline="middle"
                    className="absolute-bar-value"
                    fill={group.color}
                  >
                    {formatNumber(value)}
                  </text>
                </g>
              );
            })}
          </g>
        ))}

        <text x={0} y={boundsHeight + 22} className="chart-caption">
          Annual primary energy consumption in TWh
        </text>
      </g>
    </svg>
  );
};

export const ResponsiveAbsoluteEnergyChart = (props) => {
  const chartRef = useRef(null);
  const { width, height } = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <AbsoluteEnergyChart width={width} height={height} {...props} />
    </div>
  );
};
