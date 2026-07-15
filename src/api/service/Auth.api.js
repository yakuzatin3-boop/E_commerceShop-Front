import API from "../axiosapi/API";

export const register = async (userdata) => {
    try{
        const res = await API.post("/register", userdata);
        return res.data;
    }catch(error){
        console.log("Register Error:", error.response?.data || error.message);
        throw error;
    }
};

export const login = async (userData) => {
    try{
        const res = await API.post("/login", userData);
        const {token, user} = res.data;

        if(token){
            localStorage.setItem("token", token);
        }
        if(user?._id){
            localStorage.setItem("userId", user?._id);
        }
        return res.data;

    }catch(error){
        console.error("Login failed : ", error.response?.data || error.message);
        throw error;
    };
};

export const getuser = async () => {
    try {
        const userId = localStorage.getItem("userId");
        
        if (!userId) return null;

        const res = await API.get(`/user/${userId}`);
        return res.data;
    } catch (error) {
        console.error("Get user failed: ", error.response?.data || error.message);
        throw error;
    }
}
export const logout = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};