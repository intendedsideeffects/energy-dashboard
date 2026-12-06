import * as d3 from "d3";
import { countryData } from "./energy-story";

const getCountry = (country, year) =>
  countryData
    .find((d) => d.country === country)
    ?.values.find((d) => d.year === year);

const share = (row, key) => d3.format(".0%")(row[key] / row.total);

const periods = [
  {
    start: 1965,
    end: 1979,
    country: "United States",
    position: [0.27, 0.63],
    text: (d) => `Fossil fuels supply ${share(d, "fossil")} of primary energy.`,
  },
  {
    start: 1980,
    end: 1989,
    country: "France",
    position: [0.39, 0.12],
    text: (d) =>
      `Nuclear power now supplies ${share(d, "nuclear")} of primary energy.`,
  },
  {
    start: 1990,
    end: 1999,
    country: "Brazil",
    position: [0.4, 0.8],
    text: (d) =>
      `Renewables account for ${share(d, "renewable")} of primary energy.`,
  },
  {
    start: 2000,
    end: 2009,
    country: "China",
    position: [0.79, 0.09],
    text: (d) => {
      const baseline = getCountry("China", 1965);

      if (!baseline || baseline.total <= 0) {
        return `Fossil fuels supply ${share(d, "fossil")} of primary energy.`;
      }

      const ratio = d.total / baseline.total;

      return `Energy consumption is ${ratio.toFixed(1)} times its 1965 level.`;
    },
  },
  {
    start: 2010,
    end: 2019,
    country: "Germany",
    position: [0.39, 0.1],
    text: (d) => {
      const baseline = getCountry("Germany", 1990);

      if (!baseline || baseline.fossil <= 0) {
        return `Renewables supply ${share(d, "renewable")} of primary energy.`;
      }

      const change = (d.fossil - baseline.fossil) / baseline.fossil;

      return `Fossil fuel use is ${d3.format(".0%")(
        Math.abs(change),
      )} ${change < 0 ? "lower" : "higher"} than in 1990.`;
    },
  },
  {
    start: 2020,
    end: 2024,
    country: "China",
    position: [0.79, 0.09],
    text: (d) =>
      `Despite growing renewable energy use, ${share(d, "fossil")} of primary energy comes from fossil fuels.`,
  },
];

export const getAnnotations = (year) => {
  const period = periods.find((d) => year >= d.start && year <= d.end);

  if (!period) return [];

  const row = getCountry(period.country, year);

  if (!row || row.total <= 0) return [];

  return [
    {
      country: period.country,
      position: period.position,
      text: period.text(row),
    },
  ];
};
