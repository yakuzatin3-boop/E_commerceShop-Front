import API from "../axiosapi/API";

export const getproduct = async (
  brandId,
  categoryId,
  search
) => {
  try {
    const query = new URLSearchParams({
      brand: brandId || "",
      category: categoryId || "",
      search: search || "",
    }).toString();

    const res = await API.get(`/product?${query}`);

    return res.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getproductbyId = async (id) => {
  try {
    const res = await API.get(`/product/${id}`);
    return res.data;
  } catch (error) {
    console.error("Failed to fetch product by id:", error.response?.data || error.message);
    throw error;
  }
};

export const createProduct = async (productData) => {
  try {
    const res = await API.post("/product", productData);
    return res.data;
  } catch (error) {
    console.error("Failed to create product:", error.response?.data || error.message);
    throw error;
  }
};

export const updateproduct = async (id, productData) => {
  try {
    const res = await API.put(`/product/${id}`, productData);
    return res.data;
  } catch (error) {
    console.error("Failed to update product:", error.response?.data || error.message);
    throw error;
  }
};

export const deleteproduct = async (id) => {
  try {
    const res = await API.delete(`/product/${id}`);
    return res.data;
  } catch (error) {
    console.error("Failed to delete product:", error.response?.data || error.message);
    throw error;
  }
};
