import { useRef } from "react";
import * as d3 from "d3";
import { useDimensions } from "../hooks/use-dimensions";

const conceptData = {
  transition: [
    { time: 0, fossil: 100, renewable: 0 },
    { time: 1, fossil: 90, renewable: 10 },
    { time: 2, fossil: 70, renewable: 30 },
    { time: 3, fossil: 45, renewable: 55 },
    { time: 4, fossil: 20, renewable: 80 },
    { time: 5, fossil: 0, renewable: 100 },
  ],

  addition: [
    { time: 0, fossil: 45, renewable: 0 },
    { time: 1, fossil: 48, renewable: 4 },
    { time: 2, fossil: 52, renewable: 10 },
    { time: 3, fossil: 56, renewable: 18 },
    { time: 4, fossil: 60, renewable: 28 },
    { time: 5, fossil: 65, renewable: 35 },
  ],
};

const colors = {
  fossil: "#242625",
  renewable: "#397F79",
};

const ConceptAreaChart = ({ width, height, type }) => {
  if (width <= 0 || height <= 0) return null;

  const data = conceptData[type];

  const xScale = d3.scaleLinear().domain([0, 5]).range([0, width]);

  const yScale = d3.scaleLinear().domain([0, 100]).range([height, 0]);

  const stack = d3.stack().keys(["fossil", "renewable"]);

  const series = stack(data);

  const areaGenerator = d3
    .area()
    .x((d) => xScale(d.data.time))
    .y0((d) => yScale(d[0]))
    .y1((d) => yScale(d[1]))
    .curve(d3.curveMonotoneX);

  return (
    <svg
      width={width}
      height={height}
      role="img"
      aria-label={`Conceptual model of energy ${type}`}
    >
      {series.map((layer) => (
        <path
          key={layer.key}
          d={areaGenerator(layer)}
          fill={colors[layer.key]}
        />
      ))}
    </svg>
  );
};

export const ResponsiveConceptAreaChart = (props) => {
  const chartRef = useRef(null);

  const { width, height } = useDimensions(chartRef);

  return (
    <div ref={chartRef} style={{ width: "100%", height: "100%" }}>
      <ConceptAreaChart width={width} height={height} {...props} />
    </div>
  );
};
