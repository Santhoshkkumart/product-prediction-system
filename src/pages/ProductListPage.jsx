import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import GlassCard from "../components/ui/GlassCard";
import DemandBadge from "../components/ui/DemandBadge";
import { deleteProduct, getProducts, updateProduct } from "../services/productService";
import { getDemandLevel } from "../utils/prediction";

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(null);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts().catch(() => setProducts([]));
  }, []);

  const startEdit = (product) => {
    setEditingId(product.id);
    setDraft({ ...product });
  };

  const saveEdit = async () => {
    await updateProduct(editingId, draft);
    setEditingId(null);
    setDraft(null);
    await loadProducts();
  };

  const removeProduct = async (id) => {
    await deleteProduct(id);
    await loadProducts();
  };

  return (
    <div>
      <GlassCard title="Product List" subtitle="Manage your products and their sales performance">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-300/40 text-slate-700 dark:border-white/15 dark:text-slate-200">
                <th className="py-3">Name</th>
                <th className="py-3">Category</th>
                <th className="py-3">Price</th>
                <th className="py-3">Sales</th>
                <th className="py-3">Demand</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const isEditing = editingId === product.id;
                const row = isEditing ? draft : product;
                return (
                  <tr key={product.id} className="border-b border-slate-200/50 text-slate-700 dark:border-white/10 dark:text-slate-100">
                    <td className="py-3 pr-2">
                      {isEditing ? (
                        <input
                          className="w-full rounded-lg border border-slate-300/60 bg-white/70 px-3 py-2 text-sm text-slate-900 dark:border-white/20 dark:bg-white/10 dark:text-white"
                          value={row.name}
                          onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
                        />
                      ) : (
                        row.name
                      )}
                    </td>
                    <td className="py-3 pr-2">
                      {isEditing ? (
                        <input
                          className="w-full rounded-lg border border-slate-300/60 bg-white/70 px-3 py-2 text-sm text-slate-900 dark:border-white/20 dark:bg-white/10 dark:text-white"
                          value={row.category}
                          onChange={(e) => setDraft((prev) => ({ ...prev, category: e.target.value }))}
                        />
                      ) : (
                        row.category
                      )}
                    </td>
                    <td className="py-3 pr-2">
                      {isEditing ? (
                        <input
                          type="number"
                          className="w-24 rounded-lg border border-slate-300/60 bg-white/70 px-3 py-2 text-sm text-slate-900 dark:border-white/20 dark:bg-white/10 dark:text-white"
                          value={row.price}
                          onChange={(e) => setDraft((prev) => ({ ...prev, price: e.target.value }))}
                        />
                      ) : (
                        `$${row.price}`
                      )}
                    </td>
                    <td className="py-3 pr-2">
                      {isEditing ? (
                        <input
                          type="number"
                          className="w-24 rounded-lg border border-slate-300/60 bg-white/70 px-3 py-2 text-sm text-slate-900 dark:border-white/20 dark:bg-white/10 dark:text-white"
                          value={row.sales}
                          onChange={(e) => setDraft((prev) => ({ ...prev, sales: e.target.value }))}
                        />
                      ) : (
                        row.sales
                      )}
                    </td>
                    <td className="py-3 pr-2">
                      <DemandBadge demand={getDemandLevel(row.sales)} />
                    </td>
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-2">
                        {isEditing ? (
                          <button
                            onClick={saveEdit}
                            className="rounded-lg bg-emerald-500/30 px-3 py-1 text-xs font-medium text-emerald-100"
                          >
                            Save
                          </button>
                        ) : (
                          <button
                            onClick={() => startEdit(product)}
                            className="rounded-lg bg-sky-500/20 p-2 text-sky-200"
                            title="Edit"
                          >
                            <Pencil size={14} />
                          </button>
                        )}
                        <button
                          onClick={() => removeProduct(product.id)}
                          className="rounded-lg bg-rose-500/20 p-2 text-rose-200"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {!products.length && <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">No products found.</p>}
      </GlassCard>
    </div>
  );
}
