import {
  createContext,
  useContext,
  useState,
} from "react";

import { CreateBrand, getBrand, getBrandById } from "../api/service/Brand.api";

const BrandContext = createContext();

export const BrandProvider = ({ children }) => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBrands = async () => {
    try {
      setLoading(true);

      const res = await getBrand();

      setBrands(res.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBrandById = async (id) => {
    try {
      const res = await getBrandById(id);
      return res.data;
    } catch (error) {
      console.error(error);
    }
  };


  const addBrand = async (data) => {
    try {
      const res = await createBrand(data);

      const newBrand = res.data;

      setBrands((prev) => [...prev, newBrand]);

      return newBrand;
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <BrandContext.Provider
      value={{
        brands,
        loading,
        fetchBrands,
        fetchBrandById,
        addBrand,
      }}
    >
      {children}
    </BrandContext.Provider>
  );
};

export const useBrand = () => useContext(BrandContext);