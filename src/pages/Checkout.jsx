import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-hot-toast";
import { CreditCard, MapPin, Smartphone, ShoppingBag, ShieldCheck } from "lucide-react";

const API = import.meta.env.VITE_API_URL?.replace(/\/?$/, "") || "http://127.0.0.1:3000/api";

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart, setcart } = useCart();

  const token = localStorage.getItem("token");

  const buyNowItem = location.state?.buyNowItem;
  const checkoutItems = buyNowItem ? [buyNowItem] : cart;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    payment: buyNowItem ? "bakong" : "cash",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const totalPrice = useMemo(() => {
    return checkoutItems.reduce(
      (sum, item) => sum + (item.price || 0) * (item.qty || 1),
      0
    );
  }, [checkoutItems]);

  const getItemImage = (item) => {
    const image = Array.isArray(item?.images)
      ? item.images[0]
      : item?.images || item?.image || item?.thumbnail || item?.cover;

    return image || "https://via.placeholder.com/120x120?text=Product";
  };

  const getItemName = (item) => item?.title || item?.name || "Product";

  const apiRequest = async (url, options = {}) => {
    const res = await fetch(`${API}${url}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
        ...options.headers,
      },
      ...options,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Request failed");
    return data;
  };

  const createOrder = () => {
    return apiRequest("/orders", {
      method: "POST",
      body: JSON.stringify({
        customerName: form.name,
        phone: form.phone,
        shippingAddress: form.address,
        paymentMethod: form.payment,
        items: checkoutItems.map((item) => ({
          product: item._id || item.productId,
          quantity: item.qty || 1,
        })),
      }),
    });
  };

  const payCOD = (orderId) => {
    return apiRequest(`/orders/${orderId}/pay`, {
      method: "POST",
      body: JSON.stringify({ orderId }),
    });
  };

  const handleCheckout = async () => {
    try {
      if (!token) {
        toast.error("Please login first");
        return navigate("/login");
      }

      if (!checkoutItems.length) {
        return toast.error("Cart is empty");
      }

      if (!form.name || !form.phone || !form.address) {
        return toast.error("Please fill all fields");
      }

      setLoading(true);

      const order = await createOrder();
      const orderId = order.orderId || order._id || order?.order?._id;

      if (!orderId) throw new Error("Order ID not found");

      if (form.payment === "cash") {
        await payCOD(orderId);

        if (!buyNowItem) setcart([]);

        toast.success("Order placed successfully");
        return navigate("/success");
      }

      if (form.payment === "bakong") {
        return navigate(`/khqr/${orderId}`);
      }

      if (form.payment === "card") {
        toast("Card payment coming soon");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto mt-20 max-w-6xl px-4 py-8 sm:px-6 lg:px-8" data-aos="fade-up">
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Secure checkout</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">Almost there</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500">
          Just a quick form to complete your order.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2 text-slate-900">
            <ShoppingBag size={18} />
            <h2 className="text-lg font-semibold">Customer details</h2>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                <UserIcon />
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Phone</label>
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                <Smartphone size={18} className="text-slate-500" />
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                  className="w-full bg-transparent outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">Address</label>
            <div className="flex items-start gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
              <MapPin size={18} className="mt-0.5 text-slate-500" />
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Your shipping address"
                rows={3}
                className="w-full resize-none bg-transparent outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">Payment</label>
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
              <CreditCard size={18} className="text-slate-500" />
              <select
                name="payment"
                value={form.payment}
                onChange={handleChange}
                className="w-full bg-transparent outline-none"
              >
                <option value="cash">Cash on delivery</option>
                <option value="bakong">ABA / KHQR</option>
                <option value="card">Card payment</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={loading || !checkoutItems.length}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-600 px-5 py-3.5 font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <ShieldCheck size={18} />
            {loading ? "Processing..." : "Place order"}
          </button>
        </div>

        <div className="rounded-[24px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Your order</p>
              <h2 className="mt-2 text-xl font-semibold">Items you selected</h2>
            </div>
            <div className="rounded-2xl bg-white/10 px-3 py-2 text-sm text-slate-300">
              {checkoutItems.length} item{checkoutItems.length > 1 ? "s" : ""}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {checkoutItems.map((item, index) => (
              <div key={item._id || item.productId || index} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-3">
                <img
                  src={getItemImage(item)}
                  alt={getItemName(item)}
                  className="h-16 w-16 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-white">{getItemName(item)}</p>
                  <p className="mt-1 text-sm text-slate-300">Qty: {item.qty || 1}</p>
                </div>
                <p className="font-semibold text-cyan-300">
                  ${(item.price * (item.qty || 1)).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <p className="mt-2 text-sm text-slate-300">Fast and secure delivery.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-slate-500">
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}
