import { useState } from "react";
import GlassCard from "../components/ui/GlassCard";
import { addProduct } from "../services/productService";

const initialState = {
  name: "",
  category: "",
  price: "",
  sales: "",
  description: "",
};

export default function AddProductPage() {
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await addProduct(formData);
      setStatus("Product saved successfully.");
      setFormData(initialState);
    } catch (error) {
      setStatus(`Failed to save product: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <GlassCard title="Add Product" subtitle="Store product details and sales volume for prediction">
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1 block text-sm text-slate-700 dark:text-slate-200">Product Name</span>
            <input
              className="w-full rounded-xl border border-slate-300/60 bg-white/70 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-400 dark:border-white/20 dark:bg-white/10 dark:text-white"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Wireless Earbuds"
              required
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-700 dark:text-slate-200">Category</span>
            <input
              className="w-full rounded-xl border border-slate-300/60 bg-white/70 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-400 dark:border-white/20 dark:bg-white/10 dark:text-white"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Electronics"
              required
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-700 dark:text-slate-200">Price ($)</span>
            <input
              type="number"
              min="0"
              className="w-full rounded-xl border border-slate-300/60 bg-white/70 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-400 dark:border-white/20 dark:bg-white/10 dark:text-white"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="89"
              required
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-700 dark:text-slate-200">Sales Units</span>
            <input
              type="number"
              min="0"
              className="w-full rounded-xl border border-slate-300/60 bg-white/70 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-400 dark:border-white/20 dark:bg-white/10 dark:text-white"
              name="sales"
              value={formData.sales}
              onChange={handleChange}
              placeholder="410"
              required
            />
          </label>

          <label className="block md:col-span-2">
            <span className="mb-1 block text-sm text-slate-700 dark:text-slate-200">Description</span>
            <textarea
              className="min-h-28 w-full rounded-xl border border-slate-300/60 bg-white/70 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-400 dark:border-white/20 dark:bg-white/10 dark:text-white"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="High-comfort earbuds with adaptive EQ"
              required
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:opacity-70"
          >
            {loading ? "Saving..." : "Save Product"}
          </button>

          {status && (
            <p className="md:col-span-2 rounded-xl bg-slate-900/25 p-2 text-sm text-slate-700 dark:bg-slate-100/10 dark:text-slate-200">
              {status}
            </p>
          )}
        </form>
      </GlassCard>
    </div>
  );
}
