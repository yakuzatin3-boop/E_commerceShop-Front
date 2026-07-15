import { use } from "react";
import API from "../axiosapi/API";

export const getCart = async (userId) => {
    try{
        const res = await API.get(`/cart/${userId}`);
        return res.data;
    }catch(error){
        console.log("Get cart Error : ",
            error.response?.data || error.message
        );
        throw error;
    };
};

export const addTocart = async (cartData) => {
    try{
        const res  = await API.post('/cart', cartData);
        return res.data;
    }catch(error){
        console.log("Add to Cart error : ",
            error.response?.data || error.message
        );
        throw error
    };
};

export const removecart = async (userId, productId) => {
    try{
        const res = await API.delete(`/cart/${userId}/${productId}`);
        return res.data;
    }catch(error){
        console.log("Remove from cart Error: ",
            error.response?.data || error.message
        );
        throw error;
    }
};
export const clearCart = async (userId) => {
    try{
        const res = await API.delete(`/cart/${userId}`);
        return res.data;
    }catch(error){
        console.log("Clear cart Error : ",
            error.response?.data || error.message
        );
        throw error;
    }
};