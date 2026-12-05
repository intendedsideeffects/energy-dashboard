import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";

import { storyColors, storyLabels, formatTWh } from "../data/energy-story";

const keys = ["fossil", "nuclear", "renewable", "unallocated"];

const EnergyComparison = ({ width, height, data, mode = "relative" }) => {
  if (!width || !height || !data.length) return null;

  const margin = {
    top: 28,
    right: 2,
    bottom: 26,
    left: 2,
  };

  const boundsWidth = width - margin.left - margin.right;

  const boundsHeight = height - margin.top - margin.bottom;

  if (boundsWidth <= 0 || boundsHeight <= 0) {
    return null;
  }

  const isRelative = mode === "relative";

  const normalizedData = data.map((d) => ({
    ...d,
    ...Object.fromEntries(
      keys.map((key) => [key, isRelative ? d[key] / d.total : d[key]]),
    ),
  }));

  const series = d3.stack().keys(keys)(normalizedData);

  const maxValue = isRelative ? 1 : d3.max(data, (d) => d.total);

  const xScale = d3.scaleLinear().domain([0, maxValue]).range([0, boundsWidth]);

  const yScale = d3
    .scaleBand()
    .domain(data.map((d) => d.year))
    .range([0, boundsHeight])
    .paddingInner(0.48);

  const barHeight = yScale.bandwidth();

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label={
        isRelative
          ? "Relative energy consumption"
          : "Absolute energy consumption"
      }
    >
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {data.map((d) => (
          <text
            key={d.year}
            x={0}
            y={yScale(d.year) - 10}
            className="story-axis"
          >
            {d.year}
          </text>
        ))}

        {series.map((layer) => (
          <g key={layer.key} fill={storyColors[layer.key]}>
            {layer.map((segment) => (
              <rect
                key={segment.data.year}
                x={xScale(segment[0])}
                y={yScale(segment.data.year)}
                width={Math.max(0, xScale(segment[1]) - xScale(segment[0]))}
                height={barHeight}
              >
                <title>
                  {segment.data.year}: {storyLabels[layer.key]}{" "}
                  {isRelative
                    ? d3.format(".1%")(segment[1] - segment[0])
                    : `${formatTWh(segment[1] - segment[0])} TWh`}
                </title>
              </rect>
            ))}
          </g>
        ))}

        {data.map((d) => {
          const label = isRelative
            ? d3.format(".0%")(d.fossil / d.total)
            : formatTWh(d.fossil);

          const fossilWidth = xScale(
            isRelative ? d.fossil / d.total : d.fossil,
          );

          const fitsInside = fossilWidth > label.length * 8 + 20;

          return (
            <text
              key={d.year}
              x={fitsInside ? 10 : fossilWidth + 8}
              y={yScale(d.year) + barHeight / 2}
              dominantBaseline="middle"
              className="comparison-bar-label"
              fill={fitsInside ? "#F5F3EE" : storyColors.fossil}
            >
              {label}
            </text>
          );
        })}

        <text x={0} y={boundsHeight + 20} className="story-axis">
          0
        </text>

        <text
          x={boundsWidth}
          y={boundsHeight + 20}
          textAnchor="end"
          className="story-axis"
        >
          {isRelative ? "100%" : `${formatTWh(maxValue)} TWh`}
        </text>
      </g>
    </svg>
  );
};

export const ResponsiveEnergyComparison = (props) => {
  const chartRef = useRef(null);
  const { width, height } = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <EnergyComparison width={width} height={height} {...props} />
    </div>
  );
};
