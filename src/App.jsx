import { useState } from "react";
import * as d3 from "d3";

import { ResponsiveGlobalEnergyPies } from "./components/GlobalEnergyPies";
import { ResponsiveEnergyComparison } from "./components/EnergyComparison";
import { ResponsiveStoryAreaChart } from "./components/StoryAreaChart";
import { CountrySmallMultiples } from "./components/CountrySmallMultiples";
import { CountryEnergyExplorer } from "./components/CountryEnergyExplorer";
import { Legend } from "./components/Legend";

import { firstYear, lastYear } from "./data/energy-summary";
import { worldData, storyColors, storyLabels } from "./data/energy-story";

import "./App.css";

const comparisonData = [firstYear, lastYear];

const fossilShareChange =
  (lastYear.fossil / lastYear.total - firstYear.fossil / firstYear.total) * 100;

const fossilGrowth =
  ((lastYear.fossil - firstYear.fossil) / firstYear.fossil) * 100;

const totalRatio = lastYear.total / firstYear.total;

const formatChange = d3.format("+.0f");

function App() {
  const [areaYear, setAreaYear] = useState(null);

  return (
    <main className="article">
      {/* HERO */}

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

          <figcaption className="source">
            Circle area shows total primary energy consumption. Unallocated
            energy is excluded from the segments.
          </figcaption>
        </figure>
      </header>

      {/* CHAPTER 1: RELATIVE VS ABSOLUTE */}

      <section className="chapter">
        <h2>What percentages don't tell us</h2>

        <p className="chapter-intro">
          In 1965, fossil fuels accounted for around 93% of global energy
          consumption. By 2024, that share had fallen to 81%. At first glance,
          this looks like progress.
        </p>

        <p className="chapter-intro">
          But percentages only tell us how energy is divided between different
          sources. They tell us nothing about how much energy we actually use.
        </p>

        <div className="perspective-grid">
          <figure className="perspective-panel">
            <h3>Relative consumption</h3>

            <p className="chart-description">Share of global primary energy</p>

            <div className="perspective-chart">
              <ResponsiveEnergyComparison
                data={comparisonData}
                mode="relative"
              />
            </div>

            <figcaption className="perspective-stat">
              <span className="perspective-number">
                {formatChange(fossilShareChange)} pp
              </span>

              <span>Fossil share</span>
            </figcaption>
          </figure>

          <figure className="perspective-panel">
            <h3>Absolute consumption</h3>

            <p className="chart-description">Global primary energy in TWh</p>

            <div className="perspective-chart">
              <ResponsiveEnergyComparison
                data={comparisonData}
                mode="absolute"
              />
            </div>

            <figcaption className="perspective-stat">
              <span className="perspective-number">
                {formatChange(fossilGrowth)}%
              </span>

              <span>Fossil energy consumption</span>
            </figcaption>
          </figure>
        </div>

        <Legend />

        <p className="story-text">
          The world now consumes more than four times as much energy as it did
          in 1965. Although fossil fuels make up a smaller part of the energy
          mix, we use more than three times as much of them.
        </p>
      </section>

      {/* CHAPTER 2: HISTORICAL DEVELOPMENT */}

      <section className="chapter">
        <h2>Sixty years of growing demand</h2>

        <p className="chapter-intro">
          Over the past six decades, the world has added new sources of energy.
          Nuclear power became more widely used, followed much later by the
          rapid growth of wind and solar power.
        </p>

        <p className="chapter-intro">
          Yet the older sources of energy have not disappeared. As renewables
          have grown, so has our overall demand for energy.
        </p>

        <figure className="global-area-figure">
          <div className="global-area-annotation">
            <span className="perspective-number">{totalRatio.toFixed(1)}×</span>

            <span>as much energy as in 1965</span>
          </div>

          <div className="global-area-chart">
            <ResponsiveStoryAreaChart
              data={worldData}
              hoveredYear={areaYear}
              onHover={setAreaYear}
            />
          </div>

          <figcaption className="source">
            Global primary energy consumption by source · TWh
          </figcaption>
        </figure>

        <Legend />

        <p className="story-text">
          Looking at the global picture, renewable energy has so far largely
          been added to the existing energy system rather than replacing fossil
          fuels.
        </p>

        <p className="story-text">
          But not every country has followed the same path.
        </p>
      </section>

      {/* CHAPTER 3: GEOGRAPHICAL DEVELOPMENT */}

      <section className="chapter map-chapter">
        <h2>A world in transition</h2>

        <p className="chapter-intro">
          Global energy consumption has grown, but its geographical distribution
          has also changed. While some countries have reduced their reliance on
          fossil fuels, others have seen a rapid increase in energy demand.
        </p>

        <p className="chapter-intro">
          Move through time to explore how the size and composition of national
          energy systems have changed since 1965.
        </p>

        <CountryEnergyExplorer />
      </section>

      {/* CHAPTER 4: NATIONAL TRAJECTORIES */}

      <section className="chapter">
        <h2>The transition looks different in each country</h2>

        <p className="chapter-intro">
          In China, India and Vietnam, energy consumption has grown rapidly.
          These countries have expanded their use of renewable energy, but they
          are also using more fossil fuels than they did decades ago.
        </p>

        <p className="chapter-intro">
          In Germany and the United Kingdom, the picture looks different. Fossil
          energy consumption has fallen from earlier levels while renewables
          have become a larger part of the energy mix.
        </p>

        <p className="chapter-intro">
          Other countries have taken different routes. Brazil has long relied on
          renewable sources such as hydropower, while France has relied heavily
          on nuclear power for electricity generation.
        </p>

        <div className="legend">
          {["fossil", "nuclear", "renewable"].map((key) => (
            <div className="legend-item" key={key}>
              <span
                className="legend-swatch"
                style={{
                  backgroundColor: storyColors[key],
                }}
              />

              <span>{storyLabels[key]}</span>
            </div>
          ))}
        </div>

        <CountrySmallMultiples />

        <p className="source">
          Primary energy consumption in TWh. Each country has its own vertical
          scale. Compare trajectories, not absolute chart heights. Unallocated
          energy is excluded.
        </p>

        <p className="story-text">
          These differences matter. A growing share of renewables can mean very
          different things depending on whether a country's overall energy
          consumption is rising, falling or staying roughly the same.
        </p>
      </section>

      {/* CONCLUSION */}

      <section className="chapter conclusion">
        <h2>The future of fossil fuels</h2>

        <p className="chapter-intro">
          The growth of renewable energy is real. So is the continued growth of
          global fossil energy consumption. Both can happen at the same time.
        </p>

        <p className="chapter-intro">
          If the goal is to move away from fossil fuels, producing more
          renewable energy is only part of the challenge. The other part is
          reducing the amount of coal, oil and gas we use.
        </p>

        <p className="chapter-intro">
          Some countries have already begun to do this. Globally, however, we
          have yet to see a sustained decline in fossil energy consumption.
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
