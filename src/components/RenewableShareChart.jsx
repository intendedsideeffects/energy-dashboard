import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";
import { colors } from "../data/energy-summary";

const RenewableShareChart = ({ width, height, data }) => {
  if (!width || !height) return null;

  const margin = {
    top: 16,
    right: width < 500 ? 65 : 110,
    bottom: 30,
    left: width < 500 ? 48 : 70,
  };

  const boundsWidth = width - margin.left - margin.right;

  const boundsHeight = height - margin.top - margin.bottom;

  if (boundsWidth <= 0 || boundsHeight <= 0) {
    return null;
  }

  const xScale = d3.scaleLinear().domain([0, 100]).range([0, boundsWidth]);

  const yScale = d3
    .scaleBand()
    .domain(data.map((d) => d.year))
    .range([0, boundsHeight])
    .padding(0.35);

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Renewable share of global primary energy consumption"
    >
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {data.map((d) => {
          const share = (d.renewable / d.total) * 100;

          const y = yScale(d.year);
          const barHeight = yScale.bandwidth();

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
                width={boundsWidth}
                height={barHeight}
                fill="#DEDFD8"
              />

              <rect
                x={0}
                y={y}
                width={xScale(share)}
                height={barHeight}
                fill={colors.renewable}
              />

              <text
                x={boundsWidth + 16}
                y={y + barHeight / 2}
                dominantBaseline="middle"
                className="share-value"
              >
                {share.toFixed(1)}%
              </text>
            </g>
          );
        })}

        <text x={0} y={boundsHeight + 20} className="chart-caption">
          0%
        </text>

        <text
          x={boundsWidth}
          y={boundsHeight + 20}
          textAnchor="end"
          className="chart-caption"
        >
          100%
        </text>
      </g>
    </svg>
  );
};

export const ResponsiveRenewableShareChart = (props) => {
  const chartRef = useRef(null);
  const { width, height } = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <RenewableShareChart width={width} height={height} {...props} />
    </div>
  );
};
