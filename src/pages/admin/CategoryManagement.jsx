import { useEffect, useState } from "react";
import { FolderTree, Plus, Pencil, Trash2, Sparkles } from "lucide-react";
import { getcategory, CreateCategory, deleteCategory, updateCategory } from "../../api/service/CategoryApi";
import toast from "react-hot-toast";

export default function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getcategory();
      setCategories(data?.categorys || []);
    } catch (err) {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Enter category name");
    setCreating(true);
    try {
      if (editingId) {
        await updateCategory(editingId, { name: name.trim() });
        toast.success("Category updated");
        setEditingId(null);
      } else {
        await CreateCategory({ name: name.trim() });
        toast.success("Category created");
      }
      setName("");
      load();
    } catch (err) {
      toast.error("Create failed");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this category?")) return;
    try {
      await deleteCategory(id);
      toast.success("Deleted");
      load();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const handleEdit = (c) => {
    setEditingId(c._id || c.id);
    setName(c.name || "");
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-700">
              <Sparkles size={16} />
              Category manager
            </div>
            <h1 className="mt-3 text-2xl font-semibold text-slate-900">Organize your storefront</h1>
            <p className="mt-2 text-sm text-slate-500">
              Create, update, and manage category groups for easier browsing.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            <p className="text-sm text-slate-500">Total categories</p>
            <p className="text-2xl font-semibold text-slate-900">{categories.length}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm" onSubmit={handleCreate}>
          <div className="flex items-center gap-2 text-slate-900">
            <FolderTree size={18} />
            <h2 className="text-lg font-semibold">{editingId ? "Edit category" : "Add a category"}</h2>
          </div>

          <label className="mt-5 block text-sm font-medium text-slate-700">Category name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter category name"
            className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />

          <div className="mt-5 flex flex-wrap gap-3">
            <button disabled={creating} className="inline-flex items-center gap-2 rounded-2xl bg-cyan-600 px-4 py-2.5 font-medium text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-70">
              <Plus size={16} />
              {creating ? "Saving..." : editingId ? "Save changes" : "Add category"}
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
              <h2 className="text-lg font-semibold text-slate-900">Categories list</h2>
              <p className="text-sm text-slate-500">Manage your category collection</p>
            </div>
          </div>

          {loading ? (
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">Loading categories...</div>
          ) : (
            <div className="mt-6 space-y-3">
              {categories.map((c) => (
                <div key={c._id || c.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <p className="font-medium text-slate-800">{c.name}</p>
                    <p className="text-sm text-slate-500">Ready for products</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="rounded-xl p-2 text-cyan-600 transition hover:bg-cyan-100" onClick={() => handleEdit(c)}>
                      <Pencil size={16} />
                    </button>
                    <button className="rounded-xl p-2 text-red-500 transition hover:bg-red-100" onClick={() => handleDelete(c._id || c.id)}>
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
