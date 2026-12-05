import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";
import { energyKeys, energyColors, energyLabels } from "../data/energy-config";

export const ResponsiveDonutChart = (props) => {
  const chartRef = useRef(null);
  const chartSize = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <DonutChart
        width={chartSize.width}
        height={chartSize.height}
        {...props}
      />
    </div>
  );
};

const DonutChart = ({ width, height, data, year = 2024 }) => {
  if (width === 0 || height === 0) {
    return null;
  }

  // Filter data
  const worldData = data.find((d) => d.country === "World" && d.year === year);

  if (!worldData) {
    return null;
  }

  const donutData = energyKeys.map((key) => ({
    name: key,
    value: worldData[key],
  }));

  const total = d3.sum(donutData, (d) => d.value);

  // Responsive radius
  const radius = Math.min(width, height) / 2 - 20;

  if (radius <= 0 || total <= 0) {
    return null;
  }

  // Pie generator
  const pieGenerator = d3
    .pie()
    .value((d) => d.value)
    .sort(null);

  const pieData = pieGenerator(donutData);

  // Arc generator
  const arcGenerator = d3
    .arc()
    .innerRadius(radius * 0.65)
    .outerRadius(radius)
    .padAngle(0.01);

  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <g transform={`translate(${width / 2}, ${height / 2})`}>
        {/* Donut segments */}
        {pieData.map((d) => (
          <path
            key={d.data.name}
            d={arcGenerator(d)}
            fill={energyColors[d.data.name]}
          >
            <title>
              {energyLabels[d.data.name]}:{" "}
              {d3.format(".1%")(d.data.value / total)}
            </title>
          </path>
        ))}

        {/* Center label */}
        <text
          textAnchor="middle"
          y={-8}
          fontSize={Math.min(radius * 0.2, 28)}
          fontWeight={600}
        >
          {year}
        </text>

        <text textAnchor="middle" y={15} fontSize={12} fill="#666">
          Global energy mix
        </text>
      </g>
    </svg>
  );
};
