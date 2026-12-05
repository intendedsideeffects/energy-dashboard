export const YearSelector = ({ year, onYearChange }) => {
  return (
    <div className="year-selector">
      <div className="year-selector-header">
        <label htmlFor="year-slider">Explore the energy transition</label>

        <span className="selected-year">{year}</span>
      </div>

      <input
        id="year-slider"
        type="range"
        min={1965}
        max={2024}
        step={1}
        value={year}
        onChange={(e) => onYearChange(Number(e.target.value))}
      />

      <div className="year-range">
        <span>1965</span>
        <span>2024</span>
      </div>
    </div>
  );
};
