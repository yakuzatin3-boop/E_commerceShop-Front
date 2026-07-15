import { createContext, useContext, useState, useEffect } from "react";
import {
  getUser,
  GetuserById,
  Deleteuser,
  UpdateUser,
} from "../api/service/User.api";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const data = await getUser();
      setUser(data);
    } catch (error) {
      console.error("Get User Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const deleteUser = async (id) => {
    try {
      await Deleteuser(id);

      setUser((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  };

  const updateUser = async (id, userData) => {
    try {
      const updatedUser = await UpdateUser(id, userData);

      setUser((prev) =>
        prev.map((item) =>
          item._id === id ? updatedUser : item
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const getUserById = async (id) => {
    try {
      return await GetuserById(id);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        fetchUser,
        deleteUser,
        updateUser,
        getUserById,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  return useContext(UserContext);
};