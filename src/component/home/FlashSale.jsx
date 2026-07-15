import { useEffect, useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ShoppingCart } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function FlashSale() {
  const [secondsLeft, setSecondsLeft] = useState(2 * 60 * 60 + 15 * 60 + 30);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const products = useMemo(
    () => [
      {
        id: 1,
        name: "iPhone 15 Pro",
        price: 999,
        oldPrice: 1199,
        image: "/products/iphone.jpg",
      },
      {
        id: 2,
        name: "Samsung S24 Ultra",
        price: 1099,
        oldPrice: 1299,
        image: "/products/s24.jpg",
      },
      {
        id: 3,
        name: "MacBook M3",
        price: 1499,
        oldPrice: 1799,
        image: "/products/macbook.jpg",
      },
      {
        id: 4,
        name: "Gaming Headset",
        price: 79,
        oldPrice: 129,
        image: "/products/headset.jpg",
      },
      {
        id: 5,
        name: "AirPods Pro",
        price: 199,
        oldPrice: 279,
        image: "/products/airpods.jpg",
      },
    ],
    []
  );

  return (
    <section className="max-w-[1450px] mx-auto px-5 py-14">

      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-center mb-8">

        <div>
          <h2 className="text-4xl font-bold text-red-600">
            🔥 Flash Sale
          </h2>

          <p className="text-gray-500 mt-2">
            Limited-time discounts on selected products.
          </p>
        </div>

        <div className="flex gap-3 mt-5 lg:mt-0">

          {[
            String(hours).padStart(2, "0"),
            String(minutes).padStart(2, "0"),
            String(seconds).padStart(2, "0"),
          ].map((t, i) => (
            <div
              key={i}
              className="bg-black text-white rounded-xl w-16 h-16 flex items-center justify-center text-2xl font-bold shadow"
            >
              {t}
            </div>
          ))}

        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
        }}
        loop
        spaceBetween={25}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
      >
        {products.map((product) => {
          const discount = Math.round(
            ((product.oldPrice - product.price) / product.oldPrice) * 100
          );

          return (
            <SwiperSlide key={product.id}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow hover:shadow-2xl transition duration-300">

                <div className="relative bg-gray-100">

                  <span className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{discount}%
                  </span>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-56 w-full object-contain p-6 group-hover:scale-110 transition duration-500"
                  />

                </div>

                <div className="p-5">

                  <h3 className="font-semibold text-lg line-clamp-2">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-3">

                    <span className="text-red-600 font-bold text-xl">
                      ${product.price}
                    </span>

                    <span className="text-gray-400 line-through">
                      ${product.oldPrice}
                    </span>

                  </div>

                  <button className="mt-5 w-full bg-blue-700 hover:bg-red-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition">

                    <ShoppingCart size={18} />

                    Add to Cart

                  </button>

                </div>

              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}