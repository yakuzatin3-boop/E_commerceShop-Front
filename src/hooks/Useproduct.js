import { useEffect, useState } from "react";
import { getproduct } from "../api/service/Product.api";

function Useproduct() {
  const [product, setProduct] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getproduct();
        setProduct(data.products || []);
      } catch (err) {
        setError("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return {
    product,
    loading,
    error,
  };
}

export default Useproduct;
