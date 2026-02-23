import { useEffect, useMemo, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
  BarElement,
} from "chart.js";
import GlassCard from "../components/ui/GlassCard";
import DemandBadge from "../components/ui/DemandBadge";
import { getProducts } from "../services/productService";
import { getDemandLevel } from "../utils/prediction";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function PredictionPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts).catch(() => setProducts([]));
  }, []);

  const chartData = useMemo(
    () => ({
      labels: products.map((product) => product.name),
      datasets: [
        {
          label: "Sales",
          data: products.map((product) => Number(product.sales || 0)),
          backgroundColor: "rgba(56,189,248,0.65)",
          borderRadius: 8,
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
    <div className="space-y-4">
      <GlassCard title="Prediction Engine" subtitle="Rule-based demand forecast: >500 High, 200-500 Medium, <200 Low">
        <div className="space-y-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300/40 bg-white/40 px-4 py-3 dark:border-white/15 dark:bg-white/5"
            >
              <div>
                <h4 className="font-medium text-slate-800 dark:text-slate-100">{product.name}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">Sales: {product.sales}</p>
              </div>
              <DemandBadge demand={getDemandLevel(product.sales)} />
            </div>
          ))}
          {!products.length && <p className="text-sm text-slate-600 dark:text-slate-300">No products available to predict.</p>}
        </div>
      </GlassCard>

      <GlassCard title="Sales Distribution" subtitle="Visual support for prediction results">
        <div className="h-80">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </GlassCard>
    </div>
  );
}
