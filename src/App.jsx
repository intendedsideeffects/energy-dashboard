import "./App.css";
import { ResponsiveStackedAreaChart } from "./components/StackedAreaChart";
import { ResponsiveBarplot } from "./components/Barplot";
import { ResponsiveDonutChart } from "./components/DonutChart";
import { ResponsiveLineChart } from "./components/LineChart";
import { Legend } from "./components/Legend.jsx";
import { data } from "./data/energy.js";

export default function App() {
  const world2024 = data.find((d) => d.country === "World" && d.year === 2024);

  const totalEnergy = world2024.primary_energy;

  const fossilShare =
    ((world2024.coal + world2024.oil + world2024.gas) / totalEnergy) * 100;

  return (
    <main className="dashboard">
      <header className="hero">
        <div className="masthead">
          <span>ENERGY / GLOBAL PERSPECTIVES</span>
          <span>1965–2024</span>
        </div>

        <h1>A world powered by energy.</h1>

        <p className="intro">
          Six decades of consumption, transformation and the changing global
          energy mix.
        </p>

        <div className="metrics">
          <div className="metric">
            <span className="metric-value">
              {Math.round(totalEnergy).toLocaleString("en-US")}
            </span>
            <span className="metric-label">TWh consumed in 2024</span>
          </div>

          <div className="metric">
            <span className="metric-value">{fossilShare.toFixed(1)}%</span>
            <span className="metric-label">Fossil fuel share in 2024</span>
          </div>

          <div className="metric">
            <span className="metric-value">60</span>
            <span className="metric-label">Years of energy data</span>
          </div>
        </div>
      </header>

      <div className="dashboard-grid">
        <section className="chart-section stacked-area">
          <span className="eyebrow">01 / GLOBAL CONSUMPTION</span>

          <h2>The evolution of our energy mix</h2>

          <p className="chart-description">
            Global energy consumption by source, 1965–2024.
          </p>

          <Legend />

          <div className="widget">
            <ResponsiveStackedAreaChart data={data} />
          </div>
        </section>

        <section className="chart-section barplot">
          <span className="eyebrow">02 / GEOGRAPHY</span>

          <h2>Who consumes the most?</h2>

          <p className="chart-description">
            The ten largest energy-consuming countries in 2024.
          </p>

          <div className="widget">
            <ResponsiveBarplot data={data} color="#343A3D" />
          </div>
        </section>

        <section className="chart-section donut">
          <span className="eyebrow">03 / COMPOSITION</span>

          <h2>The energy mix today</h2>

          <p className="chart-description">
            The distribution of global energy consumption in 2024.
          </p>

          <div className="widget">
            <ResponsiveDonutChart data={data} year={2024} />
          </div>

          <Legend />
        </section>

        <section className="chart-section line-chart">
          <span className="eyebrow">04 / TRANSFORMATION</span>

          <h2>The rise of renewables</h2>

          <p className="chart-description">
            The development of renewable energy consumption over six decades.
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
