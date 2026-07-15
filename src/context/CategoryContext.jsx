import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  getcategory,
  getcategoryId,
  CreateCategory,
} from "../api/service/CategoryApi";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get All Categories
  const fetchCategories = async (brandId = "") => {
    try {
      setLoading(true);
      setError(null);

      const res = await getcategory(brandId);

      setCategories(res?.categorys || []);
    } catch (error) {
      console.error("Fetch Categories Error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Get Category By ID
  const fetchCategoryById = async (id) => {
    try {
      setLoading(true);
      setError(null);

      const res = await getcategoryId(id);

      return res?.category;
    } catch (error) {
      console.error("Fetch Category Error:", error);
      setError(error.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Create Category
  const createCategory = async (data) => {
    try {
      setLoading(true);
      setError(null);

      const res = await CreateCategory(data);

      const newCategory = res?.category;

      if (newCategory) {
        setCategories((prev) => [...prev, newCategory]);
      }

      return newCategory;
    } catch (error) {
      console.error("Create Category Error:", error);
      setError(error.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Auto Load Categories
  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        error,

        fetchCategories,
        fetchCategoryById,
        createCategory,

        setCategories,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = () => {
  const context = useContext(CategoryContext);

  if (!context) {
    throw new Error(
      "useCategory must be used inside CategoryProvider"
    );
  }

  return context;
};