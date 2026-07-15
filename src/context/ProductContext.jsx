import { useEffect, useState, useContext, createContext, useCallback } from "react";
import {
  getproduct,
  createProduct,
  getproductbyId,
  updateproduct,
  deleteproduct,
} from "../api/service/Product.api";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]); // ✅ FIXED NAME
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GET PRODUCTS (WITH FILTER)
  const fetchProducts = useCallback(async (
    brandId = "",
    categoryId = "",
    search = ""
  ) => {
    try {
      setLoading(true);

      const res = await getproduct(brandId, categoryId, search);
      setProducts(Array.isArray(res?.products) ? res.products : []);
    } catch (error) {
      console.log(error);
      setError("Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProductById = useCallback(async (id) => {
    try {
      return await getproductbyId(id);
    } catch (error) {
      console.error(error);
    }
  }, []);

  const addproduct = async (productData) => {
    try {
      const data = await createProduct(productData);

      setProducts((prev) => [
        ...prev,
        data.product,
      ]);

      return data;
    } catch (error) {
      throw error;
    }
  };

  // UPDATE PRODUCT
  const editProduct = async (id, productData) => {
    try {
      const data = await updateproduct(id, productData);

      setProducts((prev) =>
        prev.map((product) =>
          product._id === id ? data.product : product
        )
      );

      return data;
    } catch (error) {
      throw error;
    }
  };

  // DELETE PRODUCT
  const removeProduct = async (id) => {
    try {
      await deleteproduct(id);

      setProducts((prev) =>
        prev.filter((product) => product._id !== id)
      );
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        fetchProducts,
        fetchProductById,
        addproduct,
        editProduct,
        removeProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => useContext(ProductContext);