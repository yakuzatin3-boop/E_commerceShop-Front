import API from "../axiosapi/API";

export const getcategory = async (brandId) => {
  try {
    const res = await API.get(
      `/category?brand=${brandId || ""}`
    );
    return res.data;
  } catch (error) {
    console.log(
      "Get Category Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const CreateCategory = async (categoryData) =>{
    try{
        const res = await API.post("/category", categoryData);
        return res.data;
    }catch(error){
        console.log("Create Category Error: ",error.response?.data || error.message);
        throw error;
    };
};

export const getcategoryId = async (id) => {
    try{
        const res = await API.get(`/category/${id}`);
        return res.data;
    }catch(error){
        console.log("Get categoryId Error : ",
            error.response?.data || error.message
        );
        throw error;
    };
};

export const updateCategory = async (id, data) => {
  try {
    const res = await API.put(`/category/${id}`, data);
    return res.data;
  } catch (error) {
    console.error("Update Category Error:", error.response?.data || error.message);
    throw error;
  }
};

export const deleteCategory = async (id) => {
  try {
    const res = await API.delete(`/category/${id}`);
    return res.data;
  } catch (error) {
    console.error("Delete Category Error:", error.response?.data || error.message);
    throw error;
  }
};