import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useProduct } from "../context/ProductContext";
import { useCategory } from "../context/CategoryContext";
import { useBrand } from "../context/BrandContext";
import ProductCard from "../component/product/ProductCard";

const useQuery = () => new URLSearchParams(useLocation().search);

export default function Products() {
  const navigate = useNavigate();
  const location = useLocation();
  const query = useQuery();
  const categoryId = query.get("category") || "";
  const brandId = query.get("brandId") || "";
  const searchParam = query.get("search") || "";

  const { products, fetchProducts, loading } = useProduct();
  const { categories = [] } = useCategory();
  const { brands = [] } = useBrand();

  const [brandFilter, setBrandFilter] = useState(brandId);
  const [categoryFilter, setCategoryFilter] = useState(categoryId);
  const [search, setSearch] = useState(searchParam);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [sortBy, setSortBy] = useState("latest");
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => {
    setBrandFilter(brandId);
    setCategoryFilter(categoryId);
  }, [brandId, categoryId]);

  useEffect(() => {
    setSearch(searchParam);
  }, [searchParam]);

  useEffect(() => {
    fetchProducts(brandFilter, categoryFilter, search);
  }, [brandFilter, categoryFilter, search, fetchProducts]);

  const filteredProducts = useMemo(() => {
    const result = [...products].filter((product) => {
      const matchesSearch =
        !search ||
        product.title?.toLowerCase().includes(search.toLowerCase()) ||
        product.description?.toLowerCase().includes(search.toLowerCase());

      const matchesPrice = (product.price ?? 0) <= maxPrice;

      return matchesSearch && matchesPrice;
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    } else if (sortBy === "name") {
      result.sort((a, b) =>
        (a.title || "").localeCompare(b.title || "")
      );
    }

    return result;
  }, [products, search, maxPrice, sortBy]);

  const clearFilters = () => {
    setBrandFilter("");
    setCategoryFilter("");
    setSearch("");
    setMaxPrice(3000);
    setSortBy("latest");
    navigate("/shop");
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);

    const params = new URLSearchParams(location.search);
    if (value.trim()) {
      params.set("search", value.trim());
    } else {
      params.delete("search");
    }

    navigate(`/shop${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f8fbff_0%,_#f4f7fb_45%,_#eef2f7_100%)] pt-24 pb-16">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="mb-8 grid gap-6 xl:grid-cols-[1.8fr_1fr]">
          <section className="rounded-[28px] border border-slate-200/80 bg-white/95 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur md:p-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <span>Discover products</span>
              <span className="rounded-full bg-blue-600 px-2 py-0.5 text-white">Shop</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">
              The best items for your store
            </h1>
            <p className="mt-4 max-w-2xl text-slate-600 sm:text-lg">
              Filter by brand, category, price and sort order to find the right
              products quickly. Everything is organized for fast browsing.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Total products</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">{products.length}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Filtered results</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">{filteredProducts.length}</p>
              </div>
            </div>
          </section>

          <section className="rounded-[28px] border border-slate-200/80 bg-white/95 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur md:p-8">
            <div className="flex flex-col gap-4">
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Search products
              </div>
              <input
                value={search}
                onChange={handleSearchChange}
                placeholder="Search by name or description"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Selected brand</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">
                    {brandFilter
                      ? brands.find((item) => item._id === brandFilter)?.name
                      : "All brands"}
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Selected category</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">
                    {categoryFilter
                      ? categories.find((item) => item._id === categoryFilter)?.name
                      : "All categories"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate("/")}
                className="inline-flex items-center justify-center rounded-3xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Back to Home
              </button>
            </div>
          </section>
        </div>

        <div className="relative grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="sticky top-[96px] z-10 self-start rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Filters
                </p>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Refine results
                </h2>
              </div>
              <button
                onClick={clearFilters}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Reset
              </button>
            </div>

            <div className="space-y-5">
              <div className="rounded-[24px] bg-slate-50 p-4">
                <div className="mb-3 flex items-center justify-between text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">
                  <span>Brand</span>
                  <span className="text-slate-400">{brands.length}</span>
                </div>
                <div className="grid gap-2">
                  <button
                    type="button"
                    onClick={() => setBrandFilter("")}
                    className={`rounded-2xl border px-3 py-2 text-left text-sm transition ${
                      !brandFilter
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    All brands
                  </button>
                  {brands.map((brand) => (
                    <button
                      key={brand._id}
                      type="button"
                      onClick={() => setBrandFilter(brand._id)}
                      className={`rounded-2xl border px-3 py-2 text-left text-sm transition ${
                        brandFilter === brand._id
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {brand.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] bg-slate-50 p-4">
                <div className="mb-3 flex items-center justify-between text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">
                  <span>Category</span>
                  <span className="text-slate-400">{categories.length}</span>
                </div>
                <div className="grid gap-2">
                  <button
                    type="button"
                    onClick={() => setCategoryFilter("")}
                    className={`rounded-2xl border px-3 py-2 text-left text-sm transition ${
                      !categoryFilter
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    All categories
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category._id}
                      type="button"
                      onClick={() => setCategoryFilter(category._id)}
                      className={`rounded-2xl border px-3 py-2 text-left text-sm transition ${
                        categoryFilter === category._id
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
                  <span>Max price</span>
                  <span>${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div className="rounded-[24px] bg-slate-50 p-4">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">
                  Sort by
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: "latest", label: "Latest" },
                    { value: "price-low", label: "Low to High" },
                    { value: "price-high", label: "High to Low" },
                    { value: "name", label: "Name" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setSortBy(option.value)}
                      className={`rounded-2xl px-3 py-2 text-sm font-semibold transition ${
                        sortBy === option.value
                          ? "border border-blue-600 bg-blue-600 text-white"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <main>
            <div className="mb-6 rounded-[24px] border border-slate-200/80 bg-white/90 p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                    {filteredProducts.length} items found
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                    Browse products
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`rounded-full px-3 py-1 text-sm font-semibold transition ${
                      viewMode === "grid"
                        ? "bg-blue-600 text-white"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`rounded-full px-3 py-1 text-sm font-semibold transition ${
                      viewMode === "list"
                        ? "bg-blue-600 text-white"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    List
                  </button>
                  {brandFilter && (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                      Brand: {brands.find((item) => item._id === brandFilter)?.name}
                    </span>
                  )}
                  {categoryFilter && (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                      Category: {categories.find((item) => item._id === categoryFilter)?.name}
                    </span>
                  )}
                  <button
                    onClick={clearFilters}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="rounded-[28px] border border-slate-200 bg-white p-12 text-center text-slate-600 shadow-sm">
                Loading products...
              </div>
            ) : filteredProducts.length > 0 ? (
              viewMode === "grid" ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProducts.map((product) => (
                    <div
                      key={product._id}
                      className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-center gap-4">
                          <img
                            src={product.images?.[0] || "https://via.placeholder.com/120"}
                            alt={product.title}
                            className="h-28 w-28 rounded-3xl object-cover"
                          />
                          <div>
                            <h3 className="text-xl font-semibold text-slate-900">
                              {product.title}
                            </h3>
                            <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                              {product.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col gap-3 text-right">
                          <p className="text-2xl font-bold text-slate-900">
                            ${product.price}
                          </p>
                          <button
                            onClick={() => navigate(`/product/${product._id}`)}
                            className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                          >
                            View details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="rounded-[28px] border border-slate-200 bg-white p-12 text-center text-slate-600 shadow-sm">
                No products match these filters.
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
