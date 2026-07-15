import { useProduct } from "../../context/ProductContext";
import ProductCard from "../product/ProductCard";

export default function NewArrivals() {
  const { products } = useProduct();

  const latest = [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    )
    .slice(0, 8);

  return (
    <section className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6">
        New Arrivals
      </h2>

      <div className="grid md:grid-cols-4 gap-4">
        {latest.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}