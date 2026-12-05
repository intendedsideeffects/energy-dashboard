import { useState } from "react";
import * as d3 from "d3";

import { ResponsiveWaffleChart } from "./components/WaffleChart";
import { ResponsiveEnergyComparison } from "./components/EnergyComparison";
import { ResponsiveStoryAreaChart } from "./components/StoryAreaChart";
import { CountrySmallMultiples } from "./components/CountrySmallMultiples";

import { Legend } from "./components/Legend";
import { YearSlider } from "./components/YearSlider";

import {
  globalEnergy,
  firstYear,
  lastYear,
  formatShare,
} from "./data/energy-summary";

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
  const [selectedYear, setSelectedYear] = useState(lastYear.year);

  const selectedData = globalEnergy.find((d) => d.year === selectedYear);

  const [areaYear, setAreaYear] = useState(null);

  return (
    <main className="article">
      {/* HERO */}

      <header className="hero">
        <div className="eyebrow">Global energy / {selectedYear}</div>

        <h1>The age of fossils.</h1>

        <p className="hero-intro">
          After decades of renewable growth, the world still runs on fossil
          fuels.
        </p>

        <figure className="hero-figure">
          <div className="hero-visual">
            <div className="hero-waffle">
              <ResponsiveWaffleChart data={selectedData} />
            </div>

            <div className="hero-statistic">
              <span className="hero-number">
                {formatShare(selectedData.fossil, selectedData.total)}
              </span>

              <span className="hero-label">Fossil fuels</span>
            </div>
          </div>

          <div className="hero-slider-row">
            <YearSlider
              year={selectedYear}
              minYear={firstYear.year}
              maxYear={lastYear.year}
              onChange={setSelectedYear}
            />

            <span className="selected-year">{selectedYear}</span>
          </div>

          <figcaption>
            <Legend />
          </figcaption>
        </figure>

        <p className="source">
          Global primary energy consumption · Our World in Data
        </p>
      </header>

      {/* CHAPTER 1: RELATIVE VS ABSOLUTE */}

      <section className="chapter">
        <div className="eyebrow">The other side of progress</div>

        <h2>A smaller share. A bigger footprint.</h2>

        <p className="chapter-intro">
          Fossil fuels account for a smaller share of a much larger energy
          system.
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
      </section>

      {/* CHAPTER 2: HISTORICAL DEVELOPMENT */}

      <section className="chapter">
        <div className="eyebrow">Six decades of growth</div>

        <h2>Addition, not replacement.</h2>

        <p className="chapter-intro">
          Renewables have expanded within a growing global energy system.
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
      </section>

      {/* CHAPTER 3: NATIONAL TRAJECTORIES */}

      <section className="chapter">
        <div className="eyebrow">Beyond the global average</div>

        <h2>Not one transition.</h2>

        <p className="chapter-intro">
          The global energy transition takes very different shapes across
          countries. Where are renewables replacing fossil fuels, and where are
          they simply adding to them?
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
      </section>

      {/* CONCLUSION */}

      <section className="conclusion">
        <div className="eyebrow">
          The difference between growth and transition
        </div>

        <p>
          <span className="renewable-text">More renewable energy.</span>
          <br />
          Not yet less fossil energy.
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
