import { energyKeys, energyColors, energyLabels } from "../data/energy-config";

export const Legend = ({ keys = energyKeys }) => {
  return (
    <div className="legend">
      {keys.map((key) => (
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
