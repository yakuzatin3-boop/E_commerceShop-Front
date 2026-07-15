import API from "../axiosapi/API";

export const CreateUser = async (userData) => {
    try{
        const res = await API.post("/user", userData);
        return res.data;
    }catch(error){
        console.log("Create USer Error: ",
            error.response?.data || error.message
        );
        throw error;
    };
};

export const getUser = async () => {
    try{
        const res = await API.get("/user");
        return res.data;
    }catch(error){
        console.log("Get USer Error : ",
            error.response?.data || error.message
        );
    };
};

export const GetuserById = async (id) => {
    try{
        const res = await API.get(`/user/${id}`);

        return res.data;
    }catch(error){
        console.log("Get User Id Error: ",
            error.response?.data || error.message
        );
    };
};

export const UpdateUser = async (id, userdata) => {
    try{
        const res = await API.put(`/user/${id}`, userdata);
        return res.data;
    }catch(error){
        console.log("Update User Error: ",
            error.response?.data || error.message
        );
    };
};

export const Deleteuser = async (id) => {
    try{
        const res = await API.delete(`/user/${id}`);
        return res.data;
    }catch(error){
        console.log("Delete User Error: ",
            error.response?.data || error.message
        );
    };
};
