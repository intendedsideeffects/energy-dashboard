import { useState } from "react";
import "./App.css";

import { ResponsiveStackedAreaChart } from "./components/StackedAreaChart";
import { ResponsiveBarplot } from "./components/Barplot";
import { ResponsiveDonutChart } from "./components/DonutChart";
import { ResponsiveLineChart } from "./components/LineChart";
import { Legend } from "./components/Legend.jsx";
import { YearSelector } from "./components/YearSelector";

import { data } from "./data/energy.js";

export default function App() {
  const [selectedYear, setSelectedYear] = useState(2024);

  const worldData = data.find(
    (d) => d.country === "World" && d.year === selectedYear,
  );

  const totalEnergy = worldData.primary_energy;

  const fossilShare =
    ((worldData.coal + worldData.oil + worldData.gas) / totalEnergy) * 100;

  return (
    <main className="dashboard">
      <header className="hero">
        <div className="masthead">
          <span>ENERGY / GLOBAL PERSPECTIVES</span>
          <span>1965–2024</span>
        </div>

        <h1>The energy paradox.</h1>

        <p className="intro">
          The world is consuming more energy than ever. But is it really
          transitioning?
        </p>

        <YearSelector year={selectedYear} onYearChange={setSelectedYear} />

        <div className="metrics">
          <div className="metric">
            <span className="metric-value">
              {Math.round(totalEnergy).toLocaleString("en-US")}
            </span>
            <span className="metric-label">TWh consumed in {selectedYear}</span>
          </div>

          <div className="metric">
            <span className="metric-value">{fossilShare.toFixed(1)}%</span>
            <span className="metric-label">
              Fossil fuel share in {selectedYear}
            </span>
          </div>

          <div className="metric">
            <span className="metric-value">60</span>
            <span className="metric-label">Years of energy data</span>
          </div>
        </div>
      </header>

      <div className="dashboard-grid">
        <section className="chart-section stacked-area">
          <span className="eyebrow">01 / THE GROWING APPETITE</span>

          <h2>A world hungry for energy</h2>

          <p className="chart-description">
            Six decades of growing global energy consumption.
          </p>

          <Legend />

          <div className="widget">
            <ResponsiveStackedAreaChart data={data} />
          </div>
        </section>

        <section className="chart-section barplot">
          <span className="eyebrow">02 / THE GEOGRAPHY OF ENERGY</span>

          <h2>An unevenly powered world</h2>

          <p className="chart-description">
            The ten largest energy-consuming countries in {selectedYear}.
          </p>

          <div className="widget">
            <ResponsiveBarplot
              data={data}
              year={selectedYear}
              color="#343A3D"
            />
          </div>
        </section>

        <section className="chart-section donut">
          <span className="eyebrow">03 / THE FOSSIL DEPENDENCY</span>

          <h2>Still powered by the past</h2>

          <p className="chart-description">
            In {selectedYear}, fossil fuels accounted for{" "}
            {fossilShare.toFixed(1)}% of global primary energy consumption.
          </p>

          <div className="widget">
            <ResponsiveDonutChart data={data} year={selectedYear} />
          </div>

          <Legend />
        </section>

        <section className="chart-section line-chart">
          <span className="eyebrow">04 / THE TRANSITION</span>

          <h2>A transition or an addition?</h2>

          <p className="chart-description">
            The development of renewable energy consumption from 1965 to 2024.
          </p>

          <Legend
            keys={["hydro", "solar", "wind", "biofuel", "other_renewable"]}
          />

          <div className="widget">
            <ResponsiveLineChart data={data} />
          </div>
        </section>
      </div>

      <footer>
        <div>
          Source:{" "}
          <a
            href="https://ourworldindata.org/energy"
            target="_blank"
            rel="noreferrer"
          >
            Our World in Data
          </a>
          {" · CC BY 4.0"}
        </div>

        <span>intendedsideeffects / 2026</span>
      </footer>
    </main>
  );
}
