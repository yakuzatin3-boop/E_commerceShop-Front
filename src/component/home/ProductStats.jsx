import { useProduct } from "../../context/ProductContext";

function ProductStats() {
  const { products } = useProduct();

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-3xl font-bold">
            {products.length}
          </h2>
          <p>Total Products</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-3xl font-bold text-red-500">
            {products.filter(p => p.flashSale).length}
          </h2>
          <p>Flash Sale</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-3xl font-bold text-green-500">
            {products.filter(p => p.isNew).length}
          </h2>
          <p>New Products</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-3xl font-bold text-blue-500">
            {products.filter(p => p.featured).length}
          </h2>
          <p>Featured</p>
        </div>

      </div>
    </section>
  );
}

export default ProductStats;