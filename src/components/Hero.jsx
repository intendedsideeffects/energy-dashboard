import { ResponsiveGlobalEnergyChart, globalEnergy } from "./GlobalEnergyChart";

const firstYear = globalEnergy[0];
const lastYear = globalEnergy[globalEnergy.length - 1];

const renewableGrowth =
  ((lastYear.renewable - firstYear.renewable) / firstYear.renewable) * 100;

const fossilGrowth =
  ((lastYear.fossil - firstYear.fossil) / firstYear.fossil) * 100;

const formatGrowth = (value) => `${value >= 0 ? "+" : ""}${Math.round(value)}%`;

export const Hero = () => {
  return (
    <header className="hero">
      <div className="masthead">
        <span>GLOBAL ENERGY</span>
        <span>1965–2024</span>
      </div>

      <div className="hero-data">
        <div className="hero-heading">
          <h1 className="hero-title">
            Transition or
            <br />
            addition?
          </h1>

          <p className="hero-intro">
            Are renewables replacing fossil fuels or simply adding to our
            growing energy demand?
          </p>
        </div>

        <figure className="hero-figure">
          <div className="hero-chart">
            <ResponsiveGlobalEnergyChart />
          </div>

          <figcaption className="hero-legend">
            <div className="legend-item">
              <span className="swatch fossil" />
              Fossil fuels
            </div>

            <div className="legend-item">
              <span className="swatch nuclear" />
              Nuclear
            </div>

            <div className="legend-item">
              <span className="swatch renewable" />
              Renewables
            </div>
          </figcaption>
        </figure>

        <aside className="hero-statistics">
          <p className="statistics-period">
            {firstYear.year} → {lastYear.year}
          </p>

          <div className="statistic renewable-stat">
            <span className="statistic-value">
              {formatGrowth(renewableGrowth)}
            </span>

            <span className="statistic-label">Renewables</span>
          </div>

          <div className="statistic fossil-stat">
            <span className="statistic-value">
              {formatGrowth(fossilGrowth)}
            </span>

            <span className="statistic-label">Fossil fuels</span>
          </div>
        </aside>
      </div>

      <p className="hero-source">
        Global primary energy consumption · Our World in Data
      </p>
    </header>
  );
};
