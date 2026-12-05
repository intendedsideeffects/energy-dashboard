import { useRef } from "react";
import { useDimensions } from "../hooks/use-dimensions";
import { energyGroups, colors, labels } from "../data/energy-summary";

const WaffleChart = ({ width, height, data }) => {
  if (!width || !height) return null;

  const columns = 20;
  const rows = 5;
  const gap = 3;

  const cellWidth = (width - (columns - 1) * gap) / columns;

  const cellHeight = (height - (rows - 1) * gap) / rows;

  if (cellWidth <= 0 || cellHeight <= 0) {
    return null;
  }

  const total = energyGroups.reduce((sum, key) => sum + data[key], 0);

  let cumulative = 0;

  const segments = energyGroups.map((key) => {
    const start = cumulative;
    cumulative += (data[key] / total) * 100;

    return {
      key,
      start,
      end: cumulative,
    };
  });

  const cells = Array.from({ length: 100 }, (_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);

    const x = column * (cellWidth + gap);
    const y = row * (cellHeight + gap);

    return (
      <g key={index}>
        {segments.map(({ key, start, end }) => {
          const left = Math.max(index, start);
          const right = Math.min(index + 1, end);

          if (right <= left) return null;

          return (
            <rect
              key={key}
              x={x + (left - index) * cellWidth}
              y={y}
              width={(right - left) * cellWidth}
              height={cellHeight}
              fill={colors[key]}
            >
              <title>
                {labels[key]}: {((data[key] / total) * 100).toFixed(1)}%
              </title>
            </rect>
          );
        })}
      </g>
    );
  });

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label={`Global energy mix in ${data.year}`}
    >
      {cells}
    </svg>
  );
};

export const ResponsiveWaffleChart = (props) => {
  const chartRef = useRef(null);
  const { width, height } = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <WaffleChart width={width} height={height} {...props} />
    </div>
  );
};
