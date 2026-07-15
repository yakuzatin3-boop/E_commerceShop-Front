import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Zap } from "lucide-react";
import {
  FaStar,
  FaShoppingCart,
  FaBolt,
} from "react-icons/fa";
import { toast } from "react-hot-toast";

import { useProduct } from "../../context/ProductContext";
import { useCart } from "../../context/CartContext";
import ProductCard from "./ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

 

    const handleAddToCart = () => {
      addToCart(product, quantity);

      toast.success(
        `${quantity} ${product.title} added to cart`
      );
    };

  const {
  products,
  fetchProducts,
  fetchProductById,
} = useProduct();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] =
    useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
  loadProduct();
  fetchProducts();
  window.scrollTo({ top: 0, behavior: "smooth", });
 
}
, [id]);

  const [loading, setLoading] = useState(false); 


  const relatedProducts =
  product
    ? products?.filter(
        (item) =>
          item._id !== product._id &&
          (
            item.category?._id === product.category?._id ||
            item.brand?._id === product.brand?._id
          )
      ) || []
    : [];
  const loadProduct = async () => {
  try {
    setLoading(true);

    const data = await fetchProductById(id);
    const item = data?.product || data;

    setProduct(item);
    setSelectedImage(item.images?.[0]);

  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  // const handleAddToCart = () => {
  //   addToCart(product, quantity);

  //   alert(
  //     `${quantity} ${product.title} added to cart`
  //   );
  // };

  const handleBuyNow = () => {
  navigate("/checkout", {
    state: {
      buyNowItem: {
        _id: product._id,
        name: product.title || product.name,
        title: product.title || product.name,
        price: product.price,
        qty: quantity,
        image: product.images?.[0] || product.image,
        images: product.images || (product.image ? [product.image] : []),
      },
      autoPayment: "khqr", // 
    },
  });
};
  const [activeTab, setActiveTab] =
  useState("overview");

 if ( !product) {
  return (
    <div className="flex justify-center items-center h-screen">
      Loading Product...
    </div>
  );
}

  return (
    <div className="container mx-auto px-4 ">
      <div className="grid lg:grid-cols-2 gap-10 p-10">
        <div className="flex gap-1" >
          <div className="gap-3 mt-20 overflow-x-auto">
            {product.images?.map(
              (img, index) => (
                <img
                  key={index}
                  src={img}
                  alt=""
                  onClick={() =>
                    setSelectedImage(img)
                  }
                  className={`w-24 h-24 object-cover rounded-lg cursor-pointer mt-3 border-2 shadow ${
                    selectedImage === img
                      ? "border-blue-500"
                      : "border-gray-200"
                  }`}
                />
              )
            )}
          </div>
          <div className="bg-white w-200 h-140 rounded-xl shadow overflow-hidden">
            <img
              
              src={selectedImage}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

        </div>
        <div>
        

          <h1 className="text-4xl font-bold mt-7">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-3 mt-3">
            <div className="flex text-2xl text-yellow-600">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>  

            <span className="text-gray-500">
              ({product.totalReviews || 0} Reviews)
            </span>
          </div>
          <hr className="text-gray-300 mt-3 " />
          <div className="mt-5 flex  items-center gap-2">
            <span className="text-3xl font-bold text-red-800">
             <strong className="text-black"> Price :</strong> ${product.price}
            </span>

            {product.originalPrice >
              product.price && (
              <span className="ml-3 text-gray-800 line-through text-3xl">
                (${product.originalPrice})
              </span>

            )}
            {product.discount > 0 && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
              -{product.discount}% OFF
            </span>
          )}
          </div>

          <div className="mt-5 space-y-2">
            <p className="text-3xl text-red-800 font-extrabold">
              <strong className="text-black">Brand :</strong>{" "}
              {product?.brand?.name ||
                product?.brand ||
                "Unknown Brand"}
                        </p>

            <p className="text-3xl font-extrabold">
              <strong>Category :</strong>{" "}
              {product.category?.name}
            </p>

            <p>
              <strong>Stock:</strong>{" "}
              <span
                className={
                  product.stock > 0
                    ? "text-green-600"
                    : "text-red-600"
                }
              >
                {product.stock > 0
                  ? `${product.stock} Available`
                  : "Out of Stock"}
              </span>
            </p>
          </div>

          <p className="mt-6 text-gray-700 text-xl leading-7">
            {product.description}
          </p>

          {/* Quantity */}
          <div className="mt-6">
            <label className="font-bold block text-blue-900 text-2xl  mb-2">
              Quantity
            </label>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  quantity > 1 &&
                  setQuantity(quantity - 1)
                }
                className=" text-black font-extrabold text-4xl"
              >
                -
              </button>

              <span className="text-xl">
                {quantity}
              </span>

              <button
                onClick={() =>
                  quantity <
                    product.stock &&
                  setQuantity(quantity + 1)
                }
                className="text-red-950 text-4xl font-extrabold"
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              <FaShoppingCart />
              Add To Cart
            </button>

            <button
              onClick={handleBuyNow}
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
            >
              <FaBolt />
              Buy Now
            </button>
          </div>
        </div>
      </div>

     <div className="mt-16 bg-white rounded-xl shadow">
  <div className="flex border-b">

    <button
      onClick={() =>
        setActiveTab("overview")
      }
      className={`px-6 py-4 font-semibold ${
        activeTab === "overview"
          ? "text-blue-600 border-b-2 border-blue-600"
          : "text-gray-500"
      }`}
    >
      Overview
    </button>

    <button
      onClick={() =>
        setActiveTab("specs")
      }
      className={`px-6 py-4 font-semibold ${
        activeTab === "specs"
          ? "text-blue-600 border-b-2 border-blue-600"
          : "text-gray-500"
      }`}
    >
      Specs
    </button>

    <button
      onClick={() =>
        setActiveTab("reviews")
      }
      className={`px-6 py-4 font-semibold ${
        activeTab === "reviews"
          ? "text-blue-600 border-b-2 border-blue-600"
          : "text-gray-500"
      }`}
    >
      Reviews ({product.totalReviews || 0})
    </button>
  </div>

  <div className="p-6">
    {activeTab === "overview" && (
      <div>
        <h3 className="text-3xl text-blue-900 font-bold mb-4">
          Product Overview
        </h3>

        <p className="text-gray-600 leading-8">
          {product.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-extrabold text-blue-900 text-xl flex gap-2">
              <Zap/>Brand
            </p>
            <p className="text-2xl text-black font-bold"><i>{product.brand?.name}</i></p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-extrabold text-blue-900 text-xl flex gap-2">
              <Zap/>Category
            </p>
            <p className="text-2xl text-black font-bold">
              <i>{product.category?.name}</i>
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-extrabold text-blue-900 text-xl">
              Stock
            </p>
            <p className="text-2xl text-black font-bold"><i>{product.stock}</i></p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-extrabold text-blue-900 text-xl">
              Rating
            </p>
            <p className="text-2xl text-black font-bold"><i>{product.rating}/5</i></p>
          </div>
        </div>
      </div>
    )}

    {activeTab === "specs" && (
      <div>
        <h3 className="text-3xl text-red-800 font-bold mb-4">
          Specifications
        </h3>

        <table className="w-175 border-gray-400 rounded-2xl overflow-hidden">
          <tbody className="object-fit-cover">
            {Object.entries(
              product.specifications || {}
            ).map(
              ([key, value]) => (
                <tr
                  key={key}
                  className="border border-gray-300"
                >
                  <td className="py-3 font-extrabold text-xl pl-2 text-blue-900 capitalize w-1/3">
                    <i>{key}</i>
                  </td>

                  <td className="py-3 pl-10 text-red-900">
                    {value}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    )}

    {activeTab === "reviews" && (
      <div>
        <h3 className="text-2xl font-bold mb-4">
          Customer Reviews
        </h3>

        {product.totalReviews > 0 ? (
          <p>
            Reviews will appear here.
          </p>
        ) : (
          <div className="text-center py-10 text-gray-500">
            No reviews yet.
          </div>
        )}
      </div>
    )}
  </div>
</div>
<div className="mt-20">

  <div className="flex justify-between items-center mb-8">
    <h2 className="text-3xl font-bold">
      Related Products
    </h2>
  </div>

  {relatedProducts.length > 0 ? (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {relatedProducts
        .slice(0, 4)
        .map((item) => (
          <ProductCard
            key={item._id}
            product={item}
          />
        ))}

    </div>
  ) : (
    <div className="text-center py-10 text-gray-500">
      No Related Products Found
    </div>
  )}

</div>
    </div>
  );
}