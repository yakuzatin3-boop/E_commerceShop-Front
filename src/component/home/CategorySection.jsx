import React from "react";
import { useCategory } from "../../context/CategoryContext";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CategorySection() {
  const { categories } = useCategory();
  const navigate = useNavigate();

  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Browse</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900">Shop by category</h2>
        </div>
        <button
          onClick={() => navigate("/shop")}
          className="inline-flex items-center gap-2 text-sm font-medium text-cyan-700 hover:text-cyan-800"
        >
          View all categories <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
        {(categories || []).map((category) => (
          <div
            key={category._id}
            onClick={() => navigate(`/shop?category=${category._id}`)}
            className="group cursor-pointer overflow-hidden rounded-[22px] border border-slate-200 bg-slate-50 transition hover:-translate-y-1 hover:shadow-md"
          >
            <img
              src={category.image || "/placeholder.png"}
              alt={category.name}
              className="h-36 w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="flex items-center justify-between p-4">
              <p className="text-base font-semibold text-slate-900">{category.name}</p>
              <span className="rounded-full bg-cyan-100 p-2 text-cyan-700">
                <ArrowRight size={16} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}