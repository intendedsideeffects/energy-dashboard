import "./App.css";

export default function App() {
  return (
    <main className="dashboard">
      <header>
        <h1>The Global Energy Mix</h1>
        <p>Exploring six decades of energy consumption, 1965–2024</p>
      </header>

      <div className="dashboard-grid">
        <div className="widget stacked-area">Stacked Area Chart</div>

        <div className="widget barplot">Barplot</div>

        <div className="widget donut">Donut Chart</div>

        <div className="widget line-chart">Line Chart</div>
      </div>
    </main>
  );
}
