import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";
import {
  energyGroups,
  colors,
  labels,
  formatNumber,
} from "../data/energy-summary";

const EnergySquares = ({ width, height, data }) => {
  if (!width || !height) return null;

  const margin = {
    top: 35,
    right: 4,
    bottom: 35,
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

  const totalWidth =
    d3.sum(data, (d) => sizeScale(d.total)) + gap * (data.length - 1);

  const baseline = margin.top + boundsHeight;

  let currentX = margin.left + (boundsWidth - totalWidth) / 2;

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Absolute global energy consumption in 1965 and 2024"
    >
      {data.map((d) => {
        const size = sizeScale(d.total);
        const x = currentX;
        const y = baseline - size;

        currentX += size + gap;

        const groupTotal = d3.sum(energyGroups, (key) => d[key]);

        let currentY = baseline;

        return (
          <g key={d.year}>
            {energyGroups.map((key) => {
              const segmentHeight = (d[key] / groupTotal) * size;

              currentY -= segmentHeight;

              return (
                <rect
                  key={key}
                  x={x}
                  y={currentY}
                  width={size}
                  height={segmentHeight}
                  fill={colors[key]}
                >
                  <title>
                    {labels[key]}: {formatNumber(d[key])} TWh
                  </title>
                </rect>
              );
            })}

            <text x={x} y={y - 12} className="square-value">
              {formatNumber(d.total)} TWh
            </text>

            <text x={x} y={baseline + 24} className="square-year">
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
