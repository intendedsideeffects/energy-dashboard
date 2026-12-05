import { energyKeys, energyColors, energyLabels } from "../data/energy-config";

export const Legend = () => {
  return (
    <div className="legend">
      {energyKeys.map((key) => (
        <div className="legend-item" key={key}>
          <span
            className="legend-color"
            style={{ backgroundColor: energyColors[key] }}
          />
          <span>{energyLabels[key]}</span>
        </div>
      ))}
    </div>
  );
};
