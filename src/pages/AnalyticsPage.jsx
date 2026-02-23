import { useEffect, useMemo, useState } from "react";
import { Doughnut, Line } from "react-chartjs-2";
import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import GlassCard from "../components/ui/GlassCard";
import { getProducts } from "../services/productService";
import { summarizeDemand } from "../utils/prediction";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function AnalyticsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts).catch(() => setProducts([]));
  }, []);

  const summary = summarizeDemand(products);

  const demandData = useMemo(
    () => ({
      labels: ["High", "Medium", "Low"],
      datasets: [
        {
          data: [summary.high, summary.medium, summary.low],
          backgroundColor: [
            "rgba(16,185,129,0.75)",
            "rgba(245,158,11,0.75)",
            "rgba(244,63,94,0.75)",
          ],
          borderColor: ["#10b981", "#f59e0b", "#f43f5e"],
          borderWidth: 1,
        },
      ],
    }),
    [summary.high, summary.medium, summary.low]
  );

  const salesTrendData = useMemo(
    () => ({
      labels: products.map((product) => product.name),
      datasets: [
        {
          label: "Sales",
          data: products.map((product) => Number(product.sales || 0)),
          borderColor: "#38bdf8",
          backgroundColor: "rgba(56,189,248,0.2)",
          fill: true,
          tension: 0.35,
          pointBackgroundColor: "#7dd3fc",
        },
      ],
    }),
    [products]
  );

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#cbd5e1" },
      },
    },
    scales: {
      x: {
        ticks: { color: "#cbd5e1" },
        grid: { color: "rgba(148,163,184,0.15)" },
      },
      y: {
        ticks: { color: "#cbd5e1" },
        grid: { color: "rgba(148,163,184,0.15)" },
      },
    },
  };

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <GlassCard title="Demand Mix" subtitle="Demand category ratio from all products">
        <div className="h-80">
          <Doughnut
            data={demandData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { labels: { color: "#cbd5e1" } } },
            }}
          />
        </div>
      </GlassCard>

      <GlassCard title="Sales Trend" subtitle="Product-wise sales comparison">
        <div className="h-80">
          <Line data={salesTrendData} options={chartOptions} />
        </div>
      </GlassCard>
    </div>
  );
}
