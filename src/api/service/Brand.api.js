import API from "../axiosapi/API";

export const CreateBrand = async (brandData) => {
    try {
        const res = await API.post("/brand", brandData);
        return res.data;
    } catch (error) {
        console.error(
            "Create Brand Error: ",
            error.response?.data || error.message
        );
        throw error;
    }
};

export const getBrandById = async (id) => {
    try {
        const res = await API.get(`/brand/${id}`);
        return res.data;
    } catch (error) {
        console.error(
            "GetbrandId Error:",
            error.response?.data || error.message
        );
        throw error;
    }
};

export const getBrand = async () => {
    try {
        const res = await API.get("/brand");
        return res.data;
    } catch (error) {
        console.error(
            "Get all Brand Error: ",
            error.response?.data || error.message
        );
        throw error;
    }
};

export const updateBrand = async (id, brandData) => {
    try {
        const res = await API.put(`/brand/${id}`, brandData);
        return res.data;
    } catch (error) {
        console.error("Update Brand Error:", error.response?.data || error.message);
        throw error;
    }
};

export const deleteBrand = async (id) => {
    try {
        const res = await API.delete(`/brand/${id}`);
        return res.data;
    } catch (error) {
        console.error("Delete Brand Error:", error.response?.data || error.message);
        throw error;
    }
};