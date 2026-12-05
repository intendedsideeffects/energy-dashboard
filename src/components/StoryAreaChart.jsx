import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";

import {
  storyKeys,
  storyColors,
  formatAxis,
  formatTWh,
} from "../data/energy-story";

const StoryAreaChart = ({
  width,
  height,
  data,
  compact = false,
  hoveredYear = null,
  onHover,
}) => {
  if (!width || !height || !data.length) return null;

  const margin = compact
    ? {
        top: 12,
        right: 4,
        bottom: 25,
        left: 4,
      }
    : {
        top: 25,
        right: 12,
        bottom: 35,
        left: width < 500 ? 42 : 62,
      };

  const boundsWidth = width - margin.left - margin.right;

  const boundsHeight = height - margin.top - margin.bottom;

  if (boundsWidth <= 0 || boundsHeight <= 0) {
    return null;
  }

  const keys = compact ? storyKeys : [...storyKeys, "unallocated"];

  const series = d3.stack().keys(keys)(data);

  const maxValue = d3.max(series.flat(), (d) => d[1]);

  const xScale = d3.scaleLinear().domain([1965, 2024]).range([0, boundsWidth]);

  const yScale = d3
    .scaleLinear()
    .domain([0, maxValue])
    .range([boundsHeight, 0])
    .nice(compact ? 2 : 5);

  const areaGenerator = d3
    .area()
    .x((d) => xScale(d.data.year))
    .y0((d) => yScale(d[0]))
    .y1((d) => yScale(d[1]));

  const xTicks = compact
    ? [1965, 2024]
    : boundsWidth < 400
      ? [1965, 1980, 2000, 2024]
      : [1965, 1980, 1990, 2000, 2010, 2024];

  const yTicks = yScale.ticks(compact ? 2 : 5);

  const activeData = data.find((d) => d.year === hoveredYear);

  const handlePointerMove = (event) => {
    if (!onHover) return;

    const [pointerX] = d3.pointer(event.nativeEvent, event.currentTarget);

    const year = Math.round(xScale.invert(pointerX));

    onHover(Math.max(1965, Math.min(2024, year)));
  };

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Energy consumption over time"
    >
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {/* Horizontal grid */}

        {yTicks.map((tick) => (
          <g key={tick}>
            <line
              x1={0}
              x2={boundsWidth}
              y1={yScale(tick)}
              y2={yScale(tick)}
              stroke="var(--grid)"
              strokeWidth={0.7}
            />

            {!compact && (
              <text
                x={-10}
                y={yScale(tick)}
                textAnchor="end"
                dominantBaseline="middle"
                className="story-axis"
              >
                {formatAxis(tick)}
              </text>
            )}
          </g>
        ))}

        {/* Stacked areas */}

        {series.map((layer) => (
          <path
            key={layer.key}
            d={areaGenerator(layer)}
            fill={storyColors[layer.key]}
          />
        ))}

        {/* X axis */}

        {xTicks.map((year, index) => (
          <text
            key={year}
            x={xScale(year)}
            y={boundsHeight + 18}
            textAnchor={
              index === 0
                ? "start"
                : index === xTicks.length - 1
                  ? "end"
                  : "middle"
            }
            className={compact ? "country-axis" : "story-axis"}
          >
            {year}
          </text>
        ))}

        {/* Scale information */}

        {compact ? (
          <text
            x={boundsWidth}
            y={-3}
            textAnchor="end"
            className="country-axis"
          >
            {formatAxis(yScale.domain()[1])} TWh
          </text>
        ) : (
          <text x={0} y={-12} className="story-axis">
            TWh
          </text>
        )}

        {/* Synchronized hover */}

        {hoveredYear !== null && (
          <line
            x1={xScale(hoveredYear)}
            x2={xScale(hoveredYear)}
            y1={0}
            y2={boundsHeight}
            stroke="#777972"
            strokeWidth={1}
            strokeDasharray="3 3"
            pointerEvents="none"
          />
        )}

        {activeData &&
          series.map((layer) => {
            const point = layer.find((d) => d.data.year === hoveredYear);

            if (!point) return null;

            return (
              <circle
                key={layer.key}
                cx={xScale(hoveredYear)}
                cy={yScale(point[1])}
                r={compact ? 2.5 : 4}
                fill={storyColors[layer.key]}
                stroke="#F5F3EE"
                strokeWidth={1}
                pointerEvents="none"
              />
            );
          })}

        {/* Interaction layer */}

        <rect
          width={boundsWidth}
          height={boundsHeight}
          fill="transparent"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => onHover?.(null)}
        >
          {activeData && (
            <title>
              {hoveredYear}
              {"\n"}Fossil fuels: {formatTWh(activeData.fossil)} TWh
              {"\n"}Nuclear: {formatTWh(activeData.nuclear)} TWh
              {"\n"}Renewables: {formatTWh(activeData.renewable)} TWh
            </title>
          )}
        </rect>
      </g>
    </svg>
  );
};

export const ResponsiveStoryAreaChart = (props) => {
  const chartRef = useRef(null);
  const { width, height } = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <StoryAreaChart width={width} height={height} {...props} />
    </div>
  );
};
