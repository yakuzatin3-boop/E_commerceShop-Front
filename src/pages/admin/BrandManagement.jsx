import { useEffect, useState } from "react";
import { BadgeCheck, Plus, Pencil, Trash2, Sparkles } from "lucide-react";
import { getBrand, CreateBrand, deleteBrand, updateBrand } from "../../api/service/Brand.api";
import toast from "react-hot-toast";

export default function BrandManagement() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getBrand();
      setBrands(data?.data || []);
    } catch (err) {
      toast.error("Failed to load brands");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Enter brand name");
    setCreating(true);
    try {
      if (editingId) {
        await updateBrand(editingId, { name: name.trim() });
        toast.success("Brand updated");
        setEditingId(null);
      } else {
        await CreateBrand({ name: name.trim() });
        toast.success("Brand created");
      }
      setName("");
      load();
    } catch (err) {
      toast.error("Save failed");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this brand?")) return;
    try {
      await deleteBrand(id);
      toast.success("Deleted");
      load();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const handleEdit = (b) => {
    setEditingId(b._id || b.id);
    setName(b.name || "");
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700">
              <Sparkles size={16} />
              Brand manager
            </div>
            <h1 className="mt-3 text-2xl font-semibold text-slate-900">Build your brand lineup</h1>
            <p className="mt-2 text-sm text-slate-500">
              Keep trusted labels and partnerships organized in one place.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            <p className="text-sm text-slate-500">Total brands</p>
            <p className="text-2xl font-semibold text-slate-900">{brands.length}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm" onSubmit={handleCreate}>
          <div className="flex items-center gap-2 text-slate-900">
            <BadgeCheck size={18} />
            <h2 className="text-lg font-semibold">{editingId ? "Edit brand" : "Add a brand"}</h2>
          </div>

          <label className="mt-5 block text-sm font-medium text-slate-700">Brand name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter brand name"
            className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
          />

          <div className="mt-5 flex flex-wrap gap-3">
            <button disabled={creating} className="inline-flex items-center gap-2 rounded-2xl bg-amber-600 px-4 py-2.5 font-medium text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-70">
              <Plus size={16} />
              {creating ? "Saving..." : editingId ? "Save changes" : "Add brand"}
            </button>
            {editingId && (
              <button
                type="button"
                className="rounded-2xl border border-slate-300 px-4 py-2.5 font-medium text-slate-700 transition hover:bg-slate-50"
                onClick={() => {
                  setEditingId(null);
                  setName("");
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Brands list</h2>
              <p className="text-sm text-slate-500">Manage your available labels</p>
            </div>
          </div>

          {loading ? (
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">Loading brands...</div>
          ) : (
            <div className="mt-6 space-y-3">
              {brands.map((b) => (
                <div key={b._id || b.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <p className="font-medium text-slate-800">{b.name}</p>
                    <p className="text-sm text-slate-500">Featured brand</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="rounded-xl p-2 text-amber-600 transition hover:bg-amber-100" onClick={() => handleEdit(b)}>
                      <Pencil size={16} />
                    </button>
                    <button className="rounded-xl p-2 text-red-500 transition hover:bg-red-100" onClick={() => handleDelete(b._id || b.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
