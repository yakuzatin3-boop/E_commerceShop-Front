import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Boxes, Layers, Package, ShoppingCart, Sparkles, Tag, Users } from "lucide-react";
import { getOrders } from "../../api/service/OrderApi";
import { getproduct } from "../../api/service/Product.api";
import { getBrand } from "../../api/service/Brand.api";
import { getcategory } from "../../api/service/CategoryApi";
import { getUser } from "../../api/service/User.api";

const statCards = [
  { key: "orders", title: "Orders", icon: ShoppingCart, accent: "from-cyan-500 to-blue-500" },
  { key: "products", title: "Products", icon: Package, accent: "from-violet-500 to-fuchsia-500" },
  { key: "users", title: "Customers", icon: Users, accent: "from-emerald-500 to-teal-500" },
  { key: "brands", title: "Brands", icon: Layers, accent: "from-amber-500 to-orange-500" },
  { key: "categories", title: "Categories", icon: Tag, accent: "from-slate-600 to-slate-700" },
];

const quickActions = [
  { title: "Manage products", description: "Add, edit, or organize your catalog", to: "/admin/products" },
  { title: "Review orders", description: "Track incoming purchases and fulfill them quickly", to: "/admin/orders" },
  { title: "See customers", description: "View user accounts and admin permissions", to: "/admin/users" },
];

export default function Overview() {
  const [counts, setCounts] = useState({ orders: 0, products: 0, brands: 0, categories: 0, users: 0 });
  const [dashboardData, setDashboardData] = useState({ orders: [], products: [], users: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const [orders, products, brands, categories, users] = await Promise.all([
          getOrders(),
          getproduct(),
          getBrand(),
          getcategory(),
          getUser(),
        ]);

        if (!mounted) return;

        const orderList = Array.isArray(orders?.orders)
          ? orders.orders
          : Array.isArray(orders?.data)
            ? orders.data
            : Array.isArray(orders)
              ? orders
              : [];

        const productList = Array.isArray(products?.products)
          ? products.products
          : Array.isArray(products?.data)
            ? products.data
            : Array.isArray(products)
              ? products
              : [];

        const userList = Array.isArray(users?.data)
          ? users.data
          : Array.isArray(users?.users)
            ? users.users
            : Array.isArray(users)
              ? users
              : [];

        setCounts({
          orders: orderList.length,
          products: productList.length,
          brands: (brands?.data && brands.data.length) || 0,
          categories: (categories?.categorys && categories.categorys.length) || 0,
          users: userList.length,
        });

        setDashboardData({
          orders: orderList.slice(0, 5),
          products: productList.slice(0, 5),
          users: userList.slice(0, 5),
        });
      } catch (err) {
        // ignore errors for overview
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] bg-linear-to-br from-slate-950 via-slate-900 to-cyan-900 p-8 text-white shadow-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-cyan-100">
              <Sparkles size={16} />
              Store overview
            </div>
            <h2 className="mt-4 text-3xl font-semibold">Welcome back, admin!</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Keep your catalog, orders, and customer data in view with one polished control center.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
            <p className="text-sm text-slate-300">Live inventory snapshot</p>
            <p className="mt-2 text-2xl font-semibold">{counts.products} products</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {statCards.map(({ key, title, icon: Icon, accent }) => (
          <div key={key} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`inline-flex rounded-2xl bg-linear-to-br ${accent} p-3 text-white`}>
              <Icon size={18} />
            </div>
            <p className="mt-4 text-sm text-slate-500">{title}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {loading ? "—" : counts[key]}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Today’s highlights</h3>
              <p className="text-sm text-slate-500">A quick summary of your sales and store health.</p>
            </div>
            <div className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600">
              Healthy
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Orders</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{counts.orders}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Customers</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{counts.users}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Categories</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{counts.categories}</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900">
            <Boxes size={18} />
            <h3 className="text-lg font-semibold">Quick actions</h3>
          </div>

          <div className="mt-4 space-y-3">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                to={action.to}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition hover:border-cyan-400 hover:bg-cyan-50"
              >
                <div>
                  <p className="font-medium text-slate-800">{action.title}</p>
                  <p className="text-sm text-slate-500">{action.description}</p>
                </div>
                <ArrowRight size={16} className="text-slate-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Recent orders</h3>
              <p className="text-sm text-slate-500">Latest purchases</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {loading ? (
              <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-500">Loading orders...</div>
            ) : dashboardData.orders.length > 0 ? (
              dashboardData.orders.map((order, index) => (
                <div key={order._id || order.id || index} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-slate-800">{order?.user?.name || order?.customer?.name || `Order ${index + 1}`}</p>
                      <p className="text-sm text-slate-500">{order?.status || "Pending"}</p>
                    </div>
                    <span className="rounded-full bg-cyan-100 px-2.5 py-1 text-xs font-semibold text-cyan-700">
                      {order?.totalPrice ? `$${order.totalPrice}` : "New"}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-500">No orders yet.</div>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Latest products</h3>
              <p className="text-sm text-slate-500">Recently added items</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {loading ? (
              <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-500">Loading products...</div>
            ) : dashboardData.products.length > 0 ? (
              dashboardData.products.map((product, index) => {
                const productImage = product?.images?.[0] || product?.image || "https://via.placeholder.com/240x180?text=No+Image";
                const productName = product?.name || product?.title || "Unnamed product";
                const categoryName = product?.category?.name || product?.category || "Catalog item";
                const brandName = product?.brand?.name || product?.brand || "Brand";

                return (
                  <div key={product._id || product.id || index} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex gap-3 p-3">
                      <img
                        src={productImage}
                        alt={productName}
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-slate-800">{productName}</p>
                            <p className="text-sm text-slate-500">{brandName} • {categoryName}</p>
                          </div>
                          <span className="rounded-full bg-violet-100 px-2.5 py-1 text-xs font-semibold text-violet-700">
                            {product?.price ? `$${product.price}` : "Live"}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                            In stock
                          </span>
                          {product?.flashSale ? (
                            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                              Flash sale
                            </span>
                          ) : (
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                              New listing
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-500">No products yet.</div>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Recent users</h3>
              <p className="text-sm text-slate-500">Latest account activity</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {loading ? (
              <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-500">Loading users...</div>
            ) : dashboardData.users.length > 0 ? (
              dashboardData.users.map((user, index) => (
                <div key={user._id || user.id || index} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-slate-800">{user?.name || user?.email || "User"}</p>
                      <p className="text-sm text-slate-500">{user?.email || user?.role || "Registered"}</p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {user?.role || "User"}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-500">No users yet.</div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
