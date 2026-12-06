import { useRef } from "react";
import * as d3 from "d3";

import { useDimensions } from "../hooks/use-dimensions";
import { worldData, storyColors, formatTWh } from "../data/energy-story";

const years = [1965, 2000, 2024];

const data = years
  .map((year) => worldData.find((d) => d.year === year))
  .filter(Boolean);

const keys = ["fossil", "nuclear", "renewable"];

const labels = {
  fossil: "Fossil fuels",
  nuclear: "Nuclear",
  renewable: "Renewables",
};

const pie = d3
  .pie()
  .sort(null)
  .value((d) => d.value);

export const GlobalEnergyPies = ({ width, height }) => {
  if (width < 100 || height < 100) return null;

  const compact = width < 650;
  const columnWidth = width / data.length;

  const maxRadius = Math.min(columnWidth * 0.43, (height - 110) / 2);

  const radius = d3
    .scaleSqrt()
    .domain([0, d3.max(data, (d) => d.total)])
    .range([0, maxRadius]);

  const baseline = height - 76;

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Global energy consumption in 1965, 2000 and 2024"
    >
      {data.map((d, i) => {
        const r = radius(d.total);
        const cx = columnWidth * (i + 0.5);
        const cy = baseline - r;

        const segments = pie(
          keys.map((key) => ({
            key,
            value: d[key] ?? 0,
          })),
        );

        const arc = d3.arc().innerRadius(0).outerRadius(r);

        const isLast = i === data.length - 1;

        return (
          <g key={d.year}>
            {/* Pie chart */}

            <g transform={`translate(${cx}, ${cy})`}>
              {segments.map((segment) => (
                <path
                  key={segment.data.key}
                  d={arc(segment)}
                  fill={storyColors[segment.data.key]}
                  stroke="#F5F3EE"
                  strokeWidth={0.7}
                />
              ))}
            </g>

            {/* Year */}

            <text
              x={cx}
              y={baseline + 30}
              textAnchor="middle"
              className="hero-pie-year"
              fontSize={compact ? 14 : 18}
            >
              {d.year}
            </text>

            {/* Total energy consumption */}

            <text
              x={cx}
              y={baseline + 53}
              textAnchor="middle"
              className="hero-pie-value"
              fontSize={compact ? 10 : 13}
            >
              {formatTWh(d.total)} TWh
            </text>

            {/* Direct labels for 2024 */}

            {isLast &&
              !compact &&
              segments.map((segment) => {
                const key = segment.data.key;

                const angle = (segment.startAngle + segment.endAngle) / 2;

                const radialLength = 24;
                const horizontalLength = 18;

                const direction = Math.sin(angle) >= 0 ? 1 : -1;

                const startX = cx + Math.sin(angle) * r;

                const startY = cy - Math.cos(angle) * r;

                const elbowX = cx + Math.sin(angle) * (r + radialLength);

                const elbowY = cy - Math.cos(angle) * (r + radialLength);

                const endX = elbowX + direction * horizontalLength;

                const labelX = endX + direction * 8;

                const textAnchor = direction === 1 ? "start" : "end";

                const color = key === "nuclear" ? "#777972" : storyColors[key];

                const percentage = d3.format(".1%")(d[key] / d.total);

                return (
                  <g key={key} fill={color}>
                    {/* Leader line */}

                    <path
                      d={`
                        M ${startX} ${startY}
                        L ${elbowX} ${elbowY}
                        H ${endX}
                      `}
                      fill="none"
                      stroke={color}
                      strokeWidth={0.8}
                    />

                    {/* Annotation */}

                    {key === "fossil" ? (
                      <>
                        <text
                          x={labelX}
                          y={elbowY - 6}
                          textAnchor={textAnchor}
                          fontSize={13}
                        >
                          {labels[key]}
                        </text>

                        <text
                          x={labelX}
                          y={elbowY + 20}
                          textAnchor={textAnchor}
                          fontSize={24}
                          fontWeight={500}
                        >
                          {percentage}
                        </text>
                      </>
                    ) : (
                      <text
                        x={labelX}
                        y={elbowY + 4}
                        textAnchor={textAnchor}
                        fontSize={13}
                        fontWeight={500}
                      >
                        {labels[key]} · {percentage}
                      </text>
                    )}
                  </g>
                );
              })}
          </g>
        );
      })}
    </svg>
  );
};

export const ResponsiveGlobalEnergyPies = () => {
  const chartRef = useRef(null);
  const { width, height } = useDimensions(chartRef);

  return (
    <div
      ref={chartRef}
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <GlobalEnergyPies width={width} height={height} />
    </div>
  );
};
