import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import ContactSection from "../component/home/ContactSection";

export default function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
    });
  }, []);

  return (
    <div className="bg-gray-50 text-gray-900">
      <section className="bg-white text-center py-24 px-6">
        <h1 className="text-5xl font-black" data-aos="fade-down">
          Contact TechShop
        </h1>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto" data-aos="fade-up">
          Reach out for support, sales questions, product advice, or order help.
        </p>
      </section>

      <ContactSection />
    </div>
  );
}
