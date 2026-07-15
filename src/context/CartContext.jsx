import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setcart] = useState(() => {
    const saved = localStorage.getItem("cart");

    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Get Cart
  const getCart = () => cart;

  // Add To Cart
  const addToCart = (product, quantity = 1) => {
    if (!product || !product._id) return;

    setcart((prev) => {
      const existing = prev.find((item) => item._id === product._id);

      if (existing) {
        return prev.map((item) =>
          item._id === product._id
            ? {
                ...item,
                qty: item.qty + quantity,
              }
            : item,
        );
      }

      return [
        ...prev,
        {
          ...product,
          qty: quantity,
        },
      ];
    });
  };

  // Remove Item
  const removeCart = (id) => {
    setcart((prev) => prev.filter((item) => item._id !== id));
  };

  // Increase Qty
  const increaseQty = (id) => {
    setcart((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              qty: item.qty + 1,
            }
          : item,
      ),
    );
  };

  // Decrease Qty
  const decreaseQty = (id) => {
    setcart((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              qty: item.qty > 1 ? item.qty - 1 : 1,
            }
          : item,
      ),
    );
  };

  // Clear Cart
  const clearCart = () => {
    setcart([]);
  };

  // Total Price
  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price || 0) * Number(item.qty || 0),
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        setcart,
        loading,
        error,
        getCart,
        addToCart,
        removeCart,
        increaseQty,
        decreaseQty,
        clearCart,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
