import React, { useState } from "react";
import { FaShoppingCart, FaStar, FaHeart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { toast } from "react-hot-toast";

function ProductCard({ product }) {
  const [favorite, setFavorite] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
    toast.success(`${product?.title || "Product"} added to cart`);
  };

  return (
    <div className="relative group bg-white rounded-xl shadow overflow-hidden hover:shadow-xl transition-all duration-250 hover:bg-gray-100 hover:-translate-y-3">
      <span className="absolute w-10 rounded-2xl lef-40 z-10 top-1 ml-2 mt-2 text-white text-center bg-red-600">
        -{product?.discount}%
      </span>
      <button
        onClick={() => setFavorite(!favorite)}
        className="absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow-md hover:scale-110 transition"
      >
        {favorite ? (
          <FaHeart className="text-red-500 text-lg" />
        ) : (
          <FaRegHeart className="text-gray-500 text-lg" />
        )}
      </button>

      <Link to={`/product/${product._id}`}>
        <div className="overflow-hidden">
          <img
            src={
              product?.images?.[0] ||
              product?.image ||
              "https://via.placeholder.com/300"
            }
            alt={product?.title}
            className="w-full h-84 object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
      </Link>
      
      <div className="p-4">

        <div className="flex gap-2 mb-2">
          {product?.isNew && (
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
              New
            </span>
          )}

          {product?.flashSale && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
              Sale
            </span>
          )}
        </div>

        <h2 className="font-bold text-lg line-clamp-2">
          {product?.title}
        </h2>
        
        <p className="text-gray-500 text-sm mt-1">
          {product?.brand?.name || "Unknown Brand"} •{" "}
          {product?.category?.name || "No Category"}
        </p>
        <p className="flex items-center text-orange-500"><FaStar/><FaStar/><FaStar/><FaStar/><span className="text-black">({product?.rating})</span></p>

        <div className="flex justify-between w-full">
          <div className="mt-1 flex items-center gap-2">
          <span className="text-xl font-bold text-blue-600">
            ${product?.price}
          </span>

          {product?.originalPrice > product?.price && (
            <span className="text-sm text-gray-800 line-through">
              ${product?.originalPrice}
            </span>
          )}
        </div>

        <button onClick={handleAddToCart} className=" p-3 mt-4 bg-blue-600 flex gap-2 items-center justify-center text-white rounded-lg hover:bg-blue-700 font-bold">
          <FaShoppingCart />
          Add to Cart
        </button>
      </div>
      </div>
    </div>

  );
}

export default ProductCard;