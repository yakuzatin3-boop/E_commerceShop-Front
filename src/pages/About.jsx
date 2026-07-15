import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

/* ---------------- COUNTER ---------------- */
function Counter({ value, label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const speed = 20;
    const step = Math.ceil(value / 60);

    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        start = value;
        clearInterval(timer);
      }
      setCount(start);
    }, speed);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="text-center" data-aos="zoom-in">
      <h2 className="text-4xl font-black text-cyan-500">
        {count}+
      </h2>
      <p className="text-gray-600 mt-2">{label}</p>
    </div>
  );
}

/* ---------------- FEATURE CARD ---------------- */
function Feature({ icon, title, desc }) {
  return (
    <div
      data-aos="zoom-in"
      className="
        group relative p-7 rounded-2xl
        bg-white border border-gray-100
        shadow-sm hover:shadow-2xl
        transition-all duration-500
        overflow-hidden

        /* ✨ entrance + hover motion */
        hover:-translate-y-3 hover:scale-[1.02]
      "
    >
      {/* 🌈 Animated glow background */}
      <div className="
        absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500
      ">
        <div className="
          absolute -top-10 -right-10 w-44 h-44
          bg-gradient-to-r from-cyan-400/30 to-blue-500/30
          rounded-full blur-3xl animate-pulse
        " />
        <div className="
          absolute -bottom-10 -left-10 w-44 h-44
          bg-purple-400/20 rounded-full blur-3xl animate-pulse
        " />
      </div>

      {/* ✨ floating light sweep */}
      <div className="
        absolute inset-0 overflow-hidden rounded-2xl
        before:content-[''] before:absolute before:top-0 before:left-[-80%]
        before:w-[60%] before:h-full
        before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent
        before:skew-x-[-20deg]
        group-hover:before:animate-[shine_1.2s_ease-in-out]
      " />

      {/* ICON */}
      <div className="relative z-10 mb-4">
        <div className="
          w-14 h-14 flex items-center justify-center
          rounded-xl bg-cyan-500/10 text-cyan-500
          text-2xl
          group-hover:bg-cyan-500 group-hover:text-white
          group-hover:scale-110 group-hover:rotate-6
          transition-all duration-300
        ">
          <span className="group-hover:animate-bounce">
            {icon}
          </span>
        </div>
      </div>

      {/* TITLE */}
      <h3 className="
        relative z-10 text-xl font-bold mb-2
        group-hover:text-cyan-600 transition
      ">
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className="relative z-10 text-gray-600 leading-relaxed">
        {desc}
      </p>

      {/* bottom line animation */}
      <div className="
        absolute bottom-0 left-0 h-[3px] w-0
        bg-gradient-to-r from-cyan-400 to-blue-500
        group-hover:w-full transition-all duration-500
      " />

      {/* border glow */}
      <div className="
        absolute inset-0 rounded-2xl
        border border-transparent
        group-hover:border-cyan-400/30
        transition
      " />
    </div>
  );
}

/* ---------------- TESTIMONIAL ---------------- */
function Testimonial({ name, text }) {
  return (
    <div
      data-aos="zoom-in"
      className="bg-white p-6 rounded-2xl shadow"
    >
      <p className="text-gray-600 italic">"{text}"</p>
      <h4 className="mt-4 font-bold text-cyan-600">{name}</h4>
    </div>
  );
}

/* ---------------- TEAM ---------------- */
function Team({ name, role }) {
  return (
    <div
      data-aos="fade-up"
      className="bg-white p-6 rounded-2xl shadow text-center"
    >
      <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-3"></div>
      <h3 className="font-bold">{name}</h3>
      <p className="text-gray-500 text-sm">{role}</p>
    </div>
  );
}

/* ---------------- PRODUCT CARD ---------------- */
function Product({ title }) {
  return (
    <div
      data-aos="fade-up"
      className="bg-white rounded-2xl shadow p-4"
    >
      <div className="h-32 bg-gray-200 rounded-xl mb-3"></div>
      <h3 className="font-bold">{title}</h3>
    </div>
  );
}

/* ---------------- MAIN PAGE ---------------- */
export default function About() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
    });
  }, []);

  return (
    <div className="bg-gray-50 text-gray-900">

      {/* HERO */}
      <section className="bg-white text-center py-24 px-6">
        <h1 className="text-5xl font-black" data-aos="fade-down">
          About Our Platform
        </h1>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto" data-aos="fade-up">
          We build a modern ecommerce system with fast delivery, secure payments, and trusted products.
        </p>
      </section>

      {/* COUNTERS */}
      <section className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 py-16">
        <Counter value={10000} label="Happy Customers" />
        <Counter value={500} label="Products" />
        <Counter value={50} label="Brands" />
        <Counter value={24} label="Support Hours" />
      </section>

      {/* STORY */}
      <section className="container mx-auto py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4" data-aos="fade-up">
          Our Story
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          We started with a simple idea: make online shopping in Cambodia faster, easier, and more reliable.
        </p>
      </section>

      {/* FEATURES */}
      <section className="container mx-auto py-16 px-6 grid md:grid-cols-3 gap-8">
        <Feature icon="🚀" title="Fast Performance" desc="Smooth shopping experience" />
        <Feature icon="🔒" title="Secure Payments" desc="100% protected transactions" />
        <Feature icon="🚚" title="Fast Delivery" desc="Quick shipping system" />
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10" data-aos="fade-up">
          Featured Products
        </h2>

        <div className="container mx-auto grid md:grid-cols-3 gap-6">
          <Product title="Smartphone" />
          <Product title="Headphones" />
          <Product title="Laptop" />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10" data-aos="fade-up">
          What Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <Testimonial name="Sok Dara" text="Amazing service and fast delivery!" />
          <Testimonial name="Chanthy" text="Very secure and easy to use." />
          <Testimonial name="Pich" text="Best shopping platform in Cambodia!" />
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Team
        </h2>

        <div className="container mx-auto grid md:grid-cols-3 gap-6">
          <Team name="Developer" role="Full Stack Dev" />
          <Team name="Manager" role="Operations" />
          <Team name="Support" role="Customer Service" />
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20 bg-cyan-500 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Start Shopping Today
        </h2>
        <p className="mb-6">
          Join thousands of happy customers
        </p>
        <button className="bg-white text-cyan-600 px-6 py-3 rounded-xl font-bold">
          Shop Now
        </button>
      </section>

    </div>
  );
}