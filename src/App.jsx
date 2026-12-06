import { ResponsiveGlobalEnergyPies } from "./components/GlobalEnergyPies";
import { CountryEnergyExplorer } from "./components/CountryEnergyExplorer";
import { FossilChangeExplorer } from "./components/FossilChangeChart";
import { EnergyTransitionExplorer } from "./components/EnergyTransitionScatter";

import "./App.css";

function App() {
  return (
    <main className="article">
      {/* 01: OPENING */}

      <header className="opening">
        <div className="opening-copy">
          <div className="eyebrow">Global energy / 1965–2024</div>

          <h1>Our fossil world</h1>

          <p className="opening-lead">
            The share of fossil fuels has fallen. Yet we consume more than three
            times as much fossil energy as we did in 1965.
          </p>
        </div>

        <figure className="opening-figure">
          <div className="opening-chart">
            <ResponsiveGlobalEnergyPies />
          </div>

          <div className="opening-mobile-legend">
            <span className="opening-fossil">Fossil fuels</span>
            <span className="opening-nuclear">Nuclear</span>
            <span className="opening-renewable">Renewables</span>
          </div>

          <figcaption className="source">
            Circle area shows total primary energy consumption. Unallocated
            energy is excluded from the segments.
          </figcaption>
        </figure>
      </header>

      {/* 02: GEOGRAPHICAL AND HISTORICAL DEVELOPMENT */}

      <section className="chapter map-chapter">
        <h2>A world in transition</h2>

        <p className="chapter-intro">
          Over the past six decades, global energy consumption has grown and its
          geographical distribution has changed. Explore how national energy
          systems have evolved since 1965.
        </p>

        <CountryEnergyExplorer />
      </section>

      {/* 03: CHANGE IN FOSSIL ENERGY CONSUMPTION */}

      <section className="chapter transition-chapter">
        <h2>Is renewable energy replacing fossil fuels?</h2>

        <p className="chapter-intro">
          The growth of renewable energy tells only part of the story. In some
          countries, it coincides with declining fossil energy consumption. In
          others, both continue to grow.
        </p>

        <EnergyTransitionExplorer />
      </section>

      {/* CONCLUSION */}

      <section className="chapter conclusion">
        <p>
          Adding <span className="renewable-text">renewable energy</span> is not
          the same as replacing fossil fuels.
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
