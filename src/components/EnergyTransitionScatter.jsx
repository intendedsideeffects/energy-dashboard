import { useRef, useState } from "react";
import * as d3 from "d3";

import { useDimensions } from "../hooks/use-dimensions";
import {
  countryData,
  worldData,
  storyColors,
  formatTWh,
} from "../data/energy-story";

const years = worldData.map((d) => d.year);

const formatChange = d3.format("+,.0f");

const getChanges = (startYear, endYear) =>
  countryData
    .map(({ country, values }) => {
      const start = values.find((d) => d.year === startYear);
      const end = values.find((d) => d.year === endYear);

      if (!start || !end) return null;

      return {
        country,
        fossilChange: end.fossil - start.fossil,
        renewableChange: end.renewable - start.renewable,
        total: end.total,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.total - a.total);

const highlightedCountries = [
  "China",
  "India",
  "United States",
  "Germany",
  "United Kingdom",
  "Brazil",
];

export const EnergyTransitionScatter = ({
  width,
  height,
  data,
  hoveredCountry,
  onHover,
}) => {
  if (width < 100 || height < 100 || !data.length) return null;

  const compact = width < 600;

  const margin = {
    top: 65,
    right: compact ? 20 : 100,
    bottom: 65,
    left: compact ? 45 : 70,
  };

  const boundsWidth = width - margin.left - margin.right;
  const boundsHeight = height - margin.top - margin.bottom;

  const xExtent = d3.extent(data, (d) => d.fossilChange);
  const yExtent = d3.extent(data, (d) => d.renewableChange);

  const xScale = d3
    .scaleSymlog()
    .constant(500)
    .domain([Math.min(-100, xExtent[0]) * 1.2, Math.max(100, xExtent[1]) * 1.2])
    .range([0, boundsWidth]);

  const yScale = d3
    .scaleSymlog()
    .constant(500)
    .domain([Math.min(-100, yExtent[0]) * 1.2, Math.max(100, yExtent[1]) * 1.2])
    .range([boundsHeight, 0]);

  const radius = d3
    .scaleSqrt()
    .domain([0, d3.max(data, (d) => d.total)])
    .range([0, compact ? 18 : 34]);

  const tickValues = [
    -50000, -20000, -10000, -5000, -2000, -1000, -500, -100, 0, 100, 500, 1000,
    2000, 5000, 10000, 20000, 50000,
  ];

  const getTicks = (scale, minSpacing) => {
    const domain = scale.domain();

    const candidates = tickValues.filter(
      (value) => value >= domain[0] && value <= domain[1],
    );

    const ticks = [0];

    candidates
      .filter((value) => value !== 0)
      .sort((a, b) => Math.abs(a) - Math.abs(b))
      .forEach((value) => {
        if (
          ticks.every(
            (tick) => Math.abs(scale(tick) - scale(value)) >= minSpacing,
          )
        ) {
          ticks.push(value);
        }
      });

    return ticks.sort((a, b) => a - b);
  };

  const xTicks = getTicks(xScale, compact ? 42 : 65);
  const yTicks = getTicks(yScale, 32);

  const zeroX = xScale(0);
  const zeroY = yScale(0);

  const formatTick = (value) => (value === 0 ? "0" : d3.format("~s")(value));

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label="Changes in fossil and renewable energy consumption by country"
    >
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {/* Transition quadrant */}

        <rect
          x={0}
          y={0}
          width={zeroX}
          height={zeroY}
          fill={storyColors.renewable}
          opacity={0.05}
        />

        {/* X grid */}

        {xTicks.map((tick) => (
          <g key={tick}>
            <line
              x1={xScale(tick)}
              x2={xScale(tick)}
              y1={0}
              y2={boundsHeight}
              stroke="#C9CBC4"
              strokeWidth={0.6}
            />

            <text
              x={xScale(tick)}
              y={boundsHeight + 20}
              textAnchor="middle"
              className="transition-axis"
            >
              {formatTick(tick)}
            </text>
          </g>
        ))}

        {/* Y grid */}

        {yTicks.map((tick) => (
          <g key={tick}>
            <line
              x1={0}
              x2={boundsWidth}
              y1={yScale(tick)}
              y2={yScale(tick)}
              stroke="#C9CBC4"
              strokeWidth={0.6}
            />

            <text
              x={-10}
              y={yScale(tick)}
              textAnchor="end"
              dominantBaseline="middle"
              className="transition-axis"
            >
              {formatTick(tick)}
            </text>
          </g>
        ))}

        {/* Zero lines */}

        <line
          x1={zeroX}
          x2={zeroX}
          y1={0}
          y2={boundsHeight}
          stroke="#777972"
          strokeWidth={1}
          strokeDasharray="4 4"
        />

        <line
          x1={0}
          x2={boundsWidth}
          y1={zeroY}
          y2={zeroY}
          stroke="#777972"
          strokeWidth={1}
          strokeDasharray="4 4"
        />

        {/* Quadrant labels */}

        {!compact && (
          <>
            <text
              x={12}
              y={20}
              fill={storyColors.renewable}
              className="transition-quadrant"
            >
              Less fossil energy
            </text>

            <text
              x={12}
              y={38}
              fill={storyColors.renewable}
              className="transition-quadrant"
            >
              More renewables
            </text>

            <text
              x={boundsWidth - 12}
              y={20}
              textAnchor="end"
              fill={storyColors.fossil}
              className="transition-quadrant"
            >
              More fossil energy
            </text>

            <text
              x={boundsWidth - 12}
              y={38}
              textAnchor="end"
              fill={storyColors.fossil}
              className="transition-quadrant"
            >
              More renewables
            </text>
          </>
        )}

        {/* Country bubbles */}

        {data.map((d) => {
          const cx = xScale(d.fossilChange);
          const cy = yScale(d.renewableChange);

          const isTransition = d.fossilChange < 0 && d.renewableChange > 0;

          const isHovered = hoveredCountry === d.country;

          const color = isTransition
            ? storyColors.renewable
            : storyColors.fossil;

          return (
            <circle
              key={d.country}
              cx={cx}
              cy={cy}
              r={radius(d.total)}
              fill={color}
              fillOpacity={hoveredCountry && !isHovered ? 0.18 : 0.85}
              stroke="#F5F3EE"
              strokeWidth={1}
              onPointerEnter={() => onHover(d.country)}
              onPointerLeave={() => onHover(null)}
              onClick={() => onHover(d.country)}
              onFocus={() => onHover(d.country)}
              onBlur={() => onHover(null)}
              tabIndex={0}
              aria-label={`${d.country}: fossil energy ${formatChange(
                d.fossilChange,
              )} TWh, renewable energy ${formatChange(d.renewableChange)} TWh`}
              style={{ cursor: "pointer" }}
            />
          );
        })}

        {/* Country labels */}

        {data
          .filter((d) =>
            hoveredCountry
              ? hoveredCountry === d.country
              : !compact && highlightedCountries.includes(d.country),
          )
          .map((d) => {
            const cx = xScale(d.fossilChange);
            const cy = yScale(d.renewableChange);
            const r = radius(d.total);

            const alignLeft = cx > boundsWidth * 0.75;

            return (
              <text
                key={d.country}
                x={cx + (alignLeft ? -r - 7 : r + 7)}
                y={cy}
                dominantBaseline="middle"
                textAnchor={alignLeft ? "end" : "start"}
                className="transition-country-label"
                pointerEvents="none"
              >
                {d.country}
              </text>
            );
          })}

        {/* Axis titles */}

        <text x={0} y={-28} className="transition-axis-title">
          Change in renewable energy · TWh
        </text>

        <text
          x={boundsWidth / 2}
          y={boundsHeight + 48}
          textAnchor="middle"
          className="transition-axis-title"
        >
          Change in fossil energy · TWh
        </text>
      </g>
    </svg>
  );
};

export const ResponsiveEnergyTransitionScatter = (props) => {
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
      <EnergyTransitionScatter width={width} height={height} {...props} />
    </div>
  );
};

export const EnergyTransitionExplorer = () => {
  const [startYear, setStartYear] = useState(2000);
  const [endYear, setEndYear] = useState(2024);
  const [hoveredCountry, setHoveredCountry] = useState(null);

  const data = getChanges(startYear, endYear);

  const selected = data.find((d) => d.country === hoveredCountry);

  return (
    <figure className="transition-figure">
      <div className="transition-controls">
        <label>
          From
          <select
            value={startYear}
            onChange={(event) => {
              setStartYear(Number(event.target.value));
              setHoveredCountry(null);
            }}
          >
            {years
              .filter((year) => year < endYear)
              .map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
          </select>
        </label>

        <label>
          To
          <select
            value={endYear}
            onChange={(event) => {
              setEndYear(Number(event.target.value));
              setHoveredCountry(null);
            }}
          >
            {years
              .filter((year) => year > startYear)
              .map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
          </select>
        </label>
      </div>

      <div className="transition-detail">
        {selected ? (
          <>
            <span className="transition-detail-country">
              {selected.country}
            </span>

            <span>
              Fossil energy: {formatChange(selected.fossilChange)} TWh
            </span>

            <span className="renewable-text">
              Renewables: {formatChange(selected.renewableChange)} TWh
            </span>

            <span>Total: {formatTWh(selected.total)} TWh</span>
          </>
        ) : (
          <span>Explore a country to see its energy transition.</span>
        )}
      </div>

      <div className="transition-chart">
        <ResponsiveEnergyTransitionScatter
          data={data}
          hoveredCountry={hoveredCountry}
          onHover={setHoveredCountry}
        />
      </div>

      <figcaption className="source">
        Circle area represents total primary energy consumption in
        {` ${endYear}`}. Green circles indicate countries with declining fossil
        energy consumption and growing renewable energy consumption. Both axes
        use a symmetric logarithmic scale.
      </figcaption>
    </figure>
  );
};
