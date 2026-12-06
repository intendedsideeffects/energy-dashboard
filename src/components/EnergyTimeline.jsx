import { useRef, useId } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";
import { worldData, storyColors, storyKeys } from "../data/energy-story";

export const EnergyTimeline = ({ width, height, year, onChange }) => {
  const clipId = useId();

  if (!width || height <= 38) return null;

  const minYear = d3.min(worldData, (d) => d.year);
  const maxYear = d3.max(worldData, (d) => d.year);

  const padding = 8;
  const chartHeight = height - 34;

  const stackedData = d3.stack().keys(storyKeys)(worldData);

  const x = d3
    .scaleLinear()
    .domain([minYear, maxYear])
    .range([padding, width - padding]);

  const y = d3
    .scaleLinear()
    .domain([0, d3.max(stackedData, (layer) => d3.max(layer, (d) => d[1]))])
    .range([chartHeight, 4]);

  const area = d3
    .area()
    .x((d) => x(d.data.year))
    .y0((d) => y(d[0]))
    .y1((d) => y(d[1]));

  const ticks = width < 500 ? [1965, 1990, 2024] : [1965, 1980, 2000, 2024];

  return (
    <div className="energy-timeline-inner">
      <svg width={width} height={height}>
        <defs>
          <clipPath id={clipId}>
            <rect x={0} y={0} width={x(year)} height={chartHeight} />
          </clipPath>
        </defs>

        {/* Muted timeline */}

        {stackedData.map((layer) => (
          <path
            key={layer.key}
            d={area(layer)}
            fill={storyColors[layer.key]}
            opacity={0.2}
          />
        ))}

        {/* Timeline up to selected year */}

        <g clipPath={`url(#${clipId})`}>
          {stackedData.map((layer) => (
            <path
              key={layer.key}
              d={area(layer)}
              fill={storyColors[layer.key]}
            />
          ))}
        </g>

        {/* Baseline */}

        <line
          x1={padding}
          x2={width - padding}
          y1={chartHeight}
          y2={chartHeight}
          stroke="#242625"
          strokeWidth={1}
        />

        {/* Year labels */}

        {ticks.map((tick) => (
          <text
            key={tick}
            x={x(tick)}
            y={height - 5}
            textAnchor={
              tick === minYear ? "start" : tick === maxYear ? "end" : "middle"
            }
            className="energy-timeline-axis"
          >
            {tick}
          </text>
        ))}
      </svg>

      {/* Interactive year slider */}

      <input
        className="energy-timeline-slider"
        type="range"
        min={minYear}
        max={maxYear}
        step={1}
        value={year}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{
          top: chartHeight - 8,
        }}
        aria-label="Select year"
      />
    </div>
  );
};

export const ResponsiveEnergyTimeline = (props) => {
  const chartRef = useRef(null);
  const { width, height } = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <EnergyTimeline width={width} height={height} {...props} />
    </div>
  );
};
