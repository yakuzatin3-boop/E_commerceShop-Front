import { useMemo } from "react";
import { useProduct } from "../../context/ProductContext";
import { useFilter } from "../../context/FilterContext";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const { products } = useProduct();
  const { filters } = useFilter();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchMatch =
        !filters.search ||
        product.name
          .toLowerCase()
          .includes(filters.search.toLowerCase());

      return searchMatch;
    });
  }, [products, filters]);

  return (
    <section className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6">
        All Products
      </h2>

      <div className="grid md:grid-cols-4 gap-4">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}