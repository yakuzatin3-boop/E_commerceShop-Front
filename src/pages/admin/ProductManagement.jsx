import { useEffect, useState } from "react";
import { Package, Plus, Pencil, Trash2, Sparkles, Search } from "lucide-react";
import { getproduct, deleteproduct, createProduct, updateproduct } from "../../api/service/Product.api";
import { getBrand } from "../../api/service/Brand.api";
import { getcategory } from "../../api/service/CategoryApi";
import toast from "react-hot-toast";

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: "", description: "", price: "", brand: "", category: "", image: "" });
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getproduct();
      setProducts(data?.products || []);
      const [b, c] = await Promise.all([getBrand(), getcategory()]);
      setBrands(b?.data || []);
      setCategories(c?.categorys || []);
    } catch (err) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    try {
      await deleteproduct(id);
      toast.success("Deleted");
      load();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const filteredProducts = products.filter((product) => {
    const value = search.toLowerCase();
    return (
      (product?.title || "").toLowerCase().includes(value) ||
      (product?.description || "").toLowerCase().includes(value)
    );
  });

  return (
    <div className="space-y-6">
      <section className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-sm font-medium text-violet-700">
              <Sparkles size={16} />
              Product manager
            </div>
            <h1 className="mt-3 text-2xl font-semibold text-slate-900">Manage your catalog</h1>
            <p className="mt-2 text-sm text-slate-500">
              Create, edit, and organize products with a clean admin experience.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            <p className="text-sm text-slate-500">Total products</p>
            <p className="text-2xl font-semibold text-slate-900">{products.length}</p>
          </div>
        </div>
      </section>

      <section className=" gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[24px]  border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900">
            <Package size={18} />
            <h2 className="text-lg font-semibold">{editing ? "Edit product" : "Add a product"}</h2>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Product title" className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100" />
            <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Price" className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100" />
            <select value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100">
              <option value="">Select Brand</option>
              {brands.map((b) => (
                <option key={b._id || b.id} value={b._id || b.id}>{b.name}</option>
              ))}
            </select>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100">
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c._id || c.id} value={c._id || c.id}>{c.name}</option>
              ))}
            </select>
            <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Image URL" className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 md:col-span-2" />
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className="min-h-32 rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 md:col-span-2" />
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-4 py-2.5 font-medium text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-70"
              onClick={async () => {
                setSaving(true);
                try {
                  if (editing) {
                    await updateproduct(editing, form);
                    toast.success("Product updated");
                  } else {
                    await createProduct(form);
                    toast.success("Product created");
                  }
                  setForm({ title: "", description: "", price: "", brand: "", category: "", image: "" });
                  setEditing(null);
                  load();
                } catch (err) {
                  toast.error("Save failed");
                } finally {
                  setSaving(false);
                }
              }}
            >
              <Plus size={16} />
              {editing ? "Save changes" : "Create product"}
            </button>
            {editing && (
              <button
                className="rounded-2xl border border-slate-300 px-4 py-2.5 font-medium text-slate-700 transition hover:bg-slate-50"
                onClick={() => {
                  setEditing(null);
                  setForm({ title: "", description: "", price: "", brand: "", category: "", image: "" });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Products list</h2>
              <p className="text-sm text-slate-500">Preview and manage your catalog entries</p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500">
              <Search size={16} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products"
                className="w-40 bg-transparent outline-none"
              />
            </div>
          </div>

          {loading ? (
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">Loading products...</div>
          ) : (
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
              <div className="hidden grid-cols-[70px_1.3fr_1fr_0.8fr_90px] gap-3 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600 sm:grid">
                <span>Image</span>
                <span>Product</span>
                <span>Category</span>
                <span>Price</span>
                <span>Actions</span>
              </div>
              {filteredProducts.map((product) => {
                const productImage = product?.images?.[0] || product?.image || "https://via.placeholder.com/240x180?text=No+Image";
                const productName = product?.title || product?.name || "Unnamed product";
                const brandName = product?.brand?.name || product?.brand || "Brand";
                const categoryName = product?.category?.name || product?.category || "Category";

                return (
                  <div key={product._id || product.id} className="border-t border-slate-200 bg-white">
                    <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-[70px_1.3fr_1fr_0.8fr_90px] sm:items-center">
                      <img src={productImage} alt={productName} className="h-20 w-full rounded-xl object-cover sm:h-16 sm:w-[70px]" />
                      <div>
                        <p className="font-semibold text-slate-800">{productName}</p>
                        <p className="text-sm text-slate-500">{brandName}</p>
                      </div>
                      <div className="text-sm text-slate-600">{categoryName}</div>
                      <div className="text-sm font-semibold text-slate-800">${product?.price || 0}</div>
                      <div className="flex items-center gap-2">
                        <button
                          className="rounded-xl p-2 text-cyan-600 transition hover:bg-cyan-100"
                          onClick={() => {
                            setEditing(product._id || product.id);
                            setForm({
                              title: product.title || "",
                              description: product.description || "",
                              price: product.price || "",
                              brand: product.brand?._id || product.brand || "",
                              category: product.category?._id || product.category || "",
                              image: product.image || product.images?.[0] || "",
                            });
                          }}
                        >
                          <Pencil size={16} />
                        </button>
                        <button className="rounded-xl p-2 text-red-500 transition hover:bg-red-100" onClick={() => handleDelete(product._id || product.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
