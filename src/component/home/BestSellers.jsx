import { useProduct } from "../../context/ProductContext";
import ProductCard from "../product/ProductCard";

export default function BestSellers() {
  const { products } = useProduct();

  const best = [...(products || [])]
    .sort((a, b) => (b.sold || 0) - (a.sold || 0))
    .slice(0, 8);

  return (
    <section>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {best.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}