import React from "react";

const features = [
  {
    title: "Fast Delivery",
    desc: "Get your orders delivered quickly with trusted shipping partners.",
  },
  {
    title: "Secure Payments",
    desc: "Pay safely with multiple payment options and reliable checkout security.",
  },
  {
    title: "Top Quality",
    desc: "Shop from verified brands and products curated for your satisfaction.",
  },
];

export default function HomeFeatureSection() {
  return (
    <section className="container mx-auto px-4 py-16 bg-white rounded-3xl shadow-sm" data-aos="fade-up">
      <div className="text-center mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold">
          Why choose us
        </p>
        <h2 className="text-4xl font-bold mt-4">
          The features that make shopping easier
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mt-4">
          Discover an optimized shopping experience with fast performance, secure checkout, and reliable support.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group rounded-3xl border border-gray-200 bg-gray-50 p-8 transition hover:-translate-y-2 hover:shadow-2xl"
          >
            <h3 className="text-2xl font-semibold mb-3 text-slate-900">
              {feature.title}
            </h3>
            <p className="text-gray-600">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
