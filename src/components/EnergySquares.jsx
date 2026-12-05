import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";
import { formatNumber } from "../data/energy-summary";

const EnergySquares = ({ width, height, data }) => {
  if (!width || !height) return null;

  const margin = {
    top: 12,
    right: 4,
    bottom: 38,
    left: 4,
  };

  const boundsWidth = width - margin.left - margin.right;

  const boundsHeight = height - margin.top - margin.bottom;

  if (boundsWidth <= 0 || boundsHeight <= 0) {
    return null;
  }

  const maxTotal = d3.max(data, (d) => d.total);

  const gap = Math.min(32, boundsWidth * 0.06);

  const sizeRatio = d3.sum(data, (d) => Math.sqrt(d.total / maxTotal));

  const maxSize = Math.min(
    boundsHeight,
    (boundsWidth - gap * (data.length - 1)) / sizeRatio,
  );

  if (maxSize <= 0) return null;

  const sizeScale = d3.scaleSqrt().domain([0, maxTotal]).range([0, maxSize]);

  const baseline = margin.top + boundsHeight;

  let currentX = margin.left;

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Comparison of total energy consumption in 1965 and 2024"
    >
      {data.map((d, index) => {
        const size = sizeScale(d.total);

        const x = currentX;
        const y = baseline - size;

        currentX += size + gap;

        const isFirst = index === 0;

        return (
          <g key={d.year}>
            <rect
              x={x}
              y={y}
              width={size}
              height={size}
              fill={isFirst ? "#A4A8A2" : "#242625"}
            >
              <title>
                {d.year}: {formatNumber(d.total)} TWh
              </title>
            </rect>

            <text
              x={x + size * 0.07}
              y={y + size * 0.2}
              fontSize={Math.min(42, size * 0.17)}
              fontWeight={400}
              letterSpacing="-0.04em"
              fill={isFirst ? "#242625" : "#F5F3EE"}
            >
              {formatNumber(d.total)}
            </text>

            <text
              x={x + size * 0.07}
              y={y + size * 0.29}
              fontSize={Math.min(15, size * 0.09)}
              fill={isFirst ? "#242625" : "#F5F3EE"}
            >
              TWh
            </text>

            <text x={x} y={baseline + 26} className="chart-year">
              {d.year}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const ResponsiveEnergySquares = (props) => {
  const chartRef = useRef(null);
  const { width, height } = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <EnergySquares width={width} height={height} {...props} />
    </div>
  );
};
