import { useRef, useId } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";
import { worldData, storyColors, storyKeys } from "../data/energy-story";

export const EnergyTimeline = ({ width, height, year, onChange }) => {
  const clipId = useId();

  if (width < 100 || height < 60) return null;

  const [minYear, maxYear] = d3.extent(worldData, (d) => d.year);

  const left = 10;
  const right = width - 10;
  const bottom = height - 26;

  const stack = d3.stack().keys(storyKeys)(worldData);

  const x = d3.scaleLinear().domain([minYear, maxYear]).range([left, right]);

  const y = d3
    .scaleLinear()
    .domain([0, d3.max(stack, (layer) => d3.max(layer, (d) => d[1]))])
    .range([bottom, 4]);

  const area = d3
    .area()
    .x((d) => x(d.data.year))
    .y0((d) => y(d[0]))
    .y1((d) => y(d[1]));

  const markerX = x(year);

  const ticks =
    width < 280 ? [minYear, 1995, maxYear] : [minYear, 1980, 2000, maxYear];

  return (
    <div className="energy-timeline-inner">
      <svg width={width} height={height}>
        <defs>
          <clipPath id={clipId}>
            <rect x={0} y={0} width={markerX} height={bottom} />
          </clipPath>
        </defs>

        {/* Future energy consumption */}
        {stack.map((layer) => (
          <path
            key={layer.key}
            d={area(layer)}
            fill={storyColors[layer.key]}
            opacity={0.2}
          />
        ))}

        {/* Historical energy consumption */}
        <g clipPath={`url(#${clipId})`}>
          {stack.map((layer) => (
            <path
              key={layer.key}
              d={area(layer)}
              fill={storyColors[layer.key]}
            />
          ))}
        </g>

        {/* Selected year */}
        <line
          x1={markerX}
          x2={markerX}
          y1={y(
            d3.sum(
              storyKeys,
              (key) => worldData.find((d) => d.year === year)[key],
            ),
          )}
          y2={bottom}
          stroke="#f5f3ee"
          strokeWidth={1.5}
          pointerEvents="none"
        />

        {/* Baseline */}
        <line
          x1={left}
          x2={right}
          y1={bottom}
          y2={bottom}
          stroke="#242625"
          strokeWidth={1}
        />

        {/* Year labels */}
        {ticks.map((tick) => (
          <text
            key={tick}
            x={x(tick)}
            y={height - 2}
            textAnchor={
              tick === minYear ? "start" : tick === maxYear ? "end" : "middle"
            }
            className="energy-timeline-axis"
          >
            {tick}
          </text>
        ))}
      </svg>

      {/* Slider integrated into the baseline */}
      <input
        className="energy-timeline-slider"
        type="range"
        min={minYear}
        max={maxYear}
        step={1}
        value={year}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{
          top: bottom - 10,
          left: left - 10,
          width: right - left + 20,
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
    <div
      ref={chartRef}
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <EnergyTimeline width={width} height={height} {...props} />
    </div>
  );
};
