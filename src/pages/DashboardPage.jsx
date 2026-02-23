import { useEffect, useState } from "react";
import { Database, DollarSign, Package2, TrendingUp } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import { getProducts } from "../services/productService";
import { getTotalRevenue, getTotalSales, summarizeDemand } from "../utils/prediction";

export default function DashboardPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts).catch(() => setProducts([]));
  }, []);

  const demandSummary = summarizeDemand(products);
  const totalSales = getTotalSales(products);
  const revenue = getTotalRevenue(products);

  const stats = [
    { label: "Products", value: products.length, icon: Package2 },
    { label: "Total Sales", value: totalSales, icon: TrendingUp },
    { label: "Revenue", value: `$${revenue.toLocaleString()}`, icon: DollarSign },
    { label: "High Demand", value: demandSummary.high, icon: Database },
  ];

  return (
    <div className="space-y-5">
      <GlassCard>
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">
          Welcome to Predex Control Center
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Monitor products, evaluate demand, and make smarter restocking decisions.
        </p>
      </GlassCard>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={stat.label} className="h-full">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{stat.label}</p>
                  <h3 className="mt-1 text-2xl font-bold text-slate-800 dark:text-white">{stat.value}</h3>
                </div>
                <div className="rounded-xl bg-sky-500/20 p-3 text-sky-300 shadow-glow">
                  <Icon size={20} />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard title="Demand Snapshot" subtitle="Current distribution of product demand levels" className="lg:col-span-2">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border border-emerald-300/30 bg-emerald-500/15 p-4">
              <p className="text-xs uppercase tracking-wide text-emerald-200">High</p>
              <p className="mt-2 text-2xl font-bold text-emerald-100">{demandSummary.high}</p>
            </div>
            <div className="rounded-xl border border-amber-300/30 bg-amber-500/15 p-4">
              <p className="text-xs uppercase tracking-wide text-amber-200">Medium</p>
              <p className="mt-2 text-2xl font-bold text-amber-100">{demandSummary.medium}</p>
            </div>
            <div className="rounded-xl border border-rose-300/30 bg-rose-500/15 p-4">
              <p className="text-xs uppercase tracking-wide text-rose-200">Low</p>
              <p className="mt-2 text-2xl font-bold text-rose-100">{demandSummary.low}</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard title="Recent Product" subtitle="Most recently tracked item">
          {products[0] ? (
            <div className="space-y-2 text-sm">
              <p className="text-slate-700 dark:text-slate-100">{products[0].name}</p>
              <p className="text-slate-600 dark:text-slate-300">Category: {products[0].category}</p>
              <p className="text-slate-600 dark:text-slate-300">Sales: {products[0].sales}</p>
              <p className="text-slate-600 dark:text-slate-300">Price: ${products[0].price}</p>
            </div>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-300">No products added yet.</p>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
