import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import { useProduct } from "../context/ProductContext";
import { useBrand } from "../context/BrandContext";

import ProductCard from "../component/product/ProductCard";
import Brand from "../component/common/Brand";
import HeroSection from "../component/home/HeroSection";
import CategorySection from "../component/home/CategorySection";
import Map from "../component/map/Map";
import FlashSale from "../component/home/FlashSale";
import HomeFeatureSection from "../component/home/HomeFeatureSection";
import ContactSection from "../component/home/ContactSection";

export default function Home() {
  const navigate = useNavigate();
  const { products, fetchProducts, loading } = useProduct();
  const { brands, fetchBrands } = useBrand();

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
      easing: "ease-in-out",
    });
  }, []);

  // Fetch data
  useEffect(() => {
    fetchProducts();
    fetchBrands();
  }, []);

  // Refresh AOS when data changes
  useEffect(() => {
    AOS.refresh();
  }, [products, brands]);

  // Group products by brand
  const groupedProducts =
    products?.reduce((acc, product) => {
      const brandName = product?.brand?.name || "Other";

      if (!acc[brandName]) {
        acc[brandName] = [];
      }

      acc[brandName].push(product);

      return acc;
    }, {}) || {};

  if (loading) {
    return (
      <div className="text-center py-10 text-lg">
        Loading Products...
      </div>
    );
  }

  return (
    <div className="bg-gray-100">
      {/* Hero */}
      <div data-aos="fade-up">
        <HeroSection />
      </div>

      {/* containner */}
      <div className="max-w-7xl mx-auto px-4">
        <div data-aos="fade-up" className="rounded-2xl">
          <CategorySection />
        </div>
        <div data-aos="fade-up">
          <FlashSale />
        </div>
        
        
      {/* Brands */}
      <section
        className="container mx-auto py-6"
        data-aos="fade-up"
      >
        <h2 className="text-3xl font-bold mb-4">
          Top Brands
        </h2>

        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {brands?.map((brand) => (
            <Brand
              key={brand._id}
              brand={brand}
            />
          ))}
        </div>
      </section>

      {/* Products */}
      <section
        className="container mx-auto px-4 py-8"
        data-aos="fade-up"
      >
        {Object.entries(groupedProducts).map(
          ([brandName, brandProducts]) => {
            const brandId = brandProducts[0]?.brand?._id || "";

            return (
              <div key={brandName} className="mb-12">
                <div
                  className="flex justify-between items-center mb-6"
                  data-aos="fade-right"
                >
                  <h2 className="text-3xl font-bold">{brandName}</h2>

                  <button
                    onClick={() => navigate(`/shop?brandId=${brandId}`)}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    View All →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {brandProducts.map((product, index) => (
                    <div
                      key={product._id}
                      data-aos="zoom-in"
                      data-aos-delay={index * 100}
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              </div>
            );
          }
        )}
      </section>

<div data-aos="fade-up">
          <HomeFeatureSection />
        </div>
      {/* Map */}
      <div data-aos="fade-up">
          <ContactSection />
        </div>
      <div
        className="container mx-auto mb-5 overflow-hidden rounded-3xl"
        data-aos="fade-up"
      >
        <Map />
      </div>
      </div>
    </div>
  );
}