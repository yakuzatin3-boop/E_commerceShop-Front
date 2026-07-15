import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4 py-12">
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-3xl border border-slate-200 p-10 text-center">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-4">
          Order Placed Successfully!
        </h1>
        <p className="text-lg text-slate-600 mb-8">
          Thank you for your purchase. Your order is being processed and you will receive a confirmation soon.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            to="/"
            className="rounded-xl bg-blue-600 text-white px-6 py-3 text-sm font-semibold shadow hover:bg-blue-700 transition"
          >
            Continue Shopping
          </Link>
          <Link
            to="/cart"
            className="rounded-xl border border-blue-600 text-blue-600 px-6 py-3 text-sm font-semibold hover:bg-blue-50 transition"
          >
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
