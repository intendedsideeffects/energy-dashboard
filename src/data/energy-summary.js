import { data } from "./energy";

export const energyGroups = ["fossil", "nuclear", "renewable", "other"];

export const colors = {
  fossil: "#242625",
  nuclear: "#B9BAB3",
  renewable: "#397F79",
  other: "#E0DED7",
};

export const labels = {
  fossil: "Fossil fuels",
  nuclear: "Nuclear",
  renewable: "Renewables",
  other: "Unallocated",
};

export const globalEnergy = data
  .filter((d) => d.country === "World")
  .sort((a, b) => a.year - b.year)
  .map((d) => {
    const fossil = d.coal + d.oil + d.gas;

    const renewable =
      d.hydro + d.solar + d.wind + d.biofuel + d.other_renewable;

    const nuclear = d.nuclear;
    const total = d.primary_energy;

    const other = Math.max(0, total - fossil - nuclear - renewable);

    return {
      year: d.year,
      total,
      fossil,
      nuclear,
      renewable,
      other,
    };
  });

export const firstYear = globalEnergy[0];

export const lastYear = globalEnergy[globalEnergy.length - 1];

export const fossilGrowth =
  ((lastYear.fossil - firstYear.fossil) / firstYear.fossil) * 100;

export const totalGrowth = lastYear.total / firstYear.total;

export const formatNumber = (value) =>
  Math.round(value).toLocaleString("en-US");

export const formatShare = (value, total) =>
  `${Math.round((value / total) * 100)}%`;
