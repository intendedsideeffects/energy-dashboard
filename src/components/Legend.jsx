import { energyGroups, colors, labels } from "../data/energy-summary";

export const Legend = () => {
  return (
    <div className="legend">
      {energyGroups.map((key) => (
        <div className="legend-item" key={key}>
          <span
            className="legend-swatch"
            style={{ backgroundColor: colors[key] }}
          />
          <span>{labels[key]}</span>
        </div>
      ))}
    </div>
  );
};
