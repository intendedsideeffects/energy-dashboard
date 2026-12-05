import "./App.css";
import { ResponsiveStackedAreaChart } from "./components/StackedAreaChart";
import { ResponsiveBarplot } from "./components/Barplot";
import { ResponsiveDonutChart } from "./components/DonutChart";
import { Legend } from "./components/Legend";
import { data } from "./data/energy.js";

export default function App() {
  return (
    <main className="dashboard">
      <header>
        <h1>The Global Energy Mix</h1>
        <p>Exploring six decades of energy consumption, 1965–2024</p>
      </header>

      <div className="dashboard-grid">
        <section className="stacked-area">
          <h2>Global energy consumption</h2>

          <Legend />

          <div className="widget">
            <ResponsiveStackedAreaChart data={data} />
          </div>
        </section>

        <section className="barplot">
          <h2>Top 10 energy-consuming countries in 2024</h2>

          <div className="widget">
            <ResponsiveBarplot data={data} color="#4e79a7" />
          </div>
        </section>

        <section className="donut">
          <h2>Global energy mix in 2024</h2>

          <div className="widget">
            <ResponsiveDonutChart data={data} year={2024} />
          </div>
        </section>

        <div className="widget line-chart">Line Chart</div>
      </div>
    </main>
  );
}
