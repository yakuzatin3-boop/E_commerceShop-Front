import { useProduct } from "../../context/ProductContext";
import ProductCard from "../ProductCard";

function FeaturedProducts() {
  const { products } = useProduct();

  const featured = products.filter(
    item => item.featured
  );

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">

      <h2 className="text-3xl font-bold mb-6">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {featured.map(product => (
          <ProductCard
            key={product._id}
            product={product}
          />
        ))}
      </div>

    </section>
  );
}

export default FeaturedProducts;