import { ResponsiveWaffleChart } from "./components/WaffleChart";
import { ResponsiveEnergySquares } from "./components/EnergySquares";
import { Legend } from "./components/Legend";

import {
  firstYear,
  lastYear,
  fossilGrowth,
  formatShare,
} from "./data/energy-summary";

import "./App.css";

function App() {
  return (
    <main className="article">
      {/* Chapter 1: The present */}

      <header className="hero">
        <div className="eyebrow">Global energy / {lastYear.year}</div>

        <h1>The age of fossils.</h1>

        <p className="hero-intro">
          After decades of renewable growth, the world still runs on fossil
          fuels.
        </p>

        <figure className="hero-figure">
          <div className="hero-visual">
            <div className="hero-waffle">
              <ResponsiveWaffleChart data={lastYear} />
            </div>

            <div className="hero-statistic">
              <span className="hero-number">
                {formatShare(lastYear.fossil, lastYear.total)}
              </span>

              <span className="hero-label">Fossil fuels</span>
            </div>
          </div>

          <figcaption>
            <Legend />
          </figcaption>
        </figure>

        <p className="source">
          Global primary energy consumption · Our World in Data
        </p>
      </header>

      {/* Chapter 2: Relative change */}

      <section className="chapter">
        <div className="eyebrow">The changing energy mix</div>

        <h2>Things are changing.</h2>

        <p className="chapter-intro">
          Renewables account for a growing share of global energy consumption.
          The fossil share is smaller than it was in 1965.
        </p>

        <figure className="comparison">
          {[firstYear, lastYear].map((d) => (
            <div className="comparison-item" key={d.year}>
              <span className="comparison-year">{d.year}</span>

              <div className="comparison-waffle">
                <ResponsiveWaffleChart data={d} />
              </div>

              <div className="comparison-statistic">
                <span className="comparison-number">
                  {formatShare(d.fossil, d.total)}
                </span>

                <span>Fossil fuels</span>
              </div>
            </div>
          ))}
        </figure>

        <Legend />
      </section>

      {/* Chapter 3: Absolute change */}

      <section className="chapter">
        <div className="eyebrow">Beyond percentages</div>

        <h2>But the world has grown.</h2>

        <p className="chapter-intro">
          A smaller share does not necessarily mean less consumption. The world
          now uses more than four times as much energy as it did in 1965.
        </p>

        <figure className="absolute-figure">
          <div className="absolute-chart">
            <ResponsiveEnergySquares data={[firstYear, lastYear]} />
          </div>

          <div className="absolute-statistic">
            <span className="absolute-number">
              +{Math.round(fossilGrowth)}%
            </span>

            <span>Fossil energy consumption</span>
          </div>
        </figure>

        <Legend />
      </section>

      {/* Conclusion */}

      <section className="conclusion">
        <p>
          A smaller share of a much larger whole is not necessarily a reduction.
        </p>
      </section>

      <footer>
        Source: Our World in Data · Global primary energy consumption ·
        1965–2024
      </footer>
    </main>
  );
}

export default App;
