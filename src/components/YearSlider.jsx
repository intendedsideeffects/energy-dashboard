export const YearSlider = ({ year, minYear, maxYear, onChange }) => {
  const progress = ((year - minYear) / (maxYear - minYear)) * 100;

  return (
    <div className="year-slider">
      <input
        type="range"
        min={minYear}
        max={maxYear}
        step={1}
        value={year}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{
          "--progress": `${progress}%`,
        }}
        aria-label="Select year"
      />

      <div className="year-slider-labels">
        <span>{minYear}</span>
        <span>1980</span>
        <span>2000</span>
        <span>{maxYear}</span>
      </div>
    </div>
  );
};
