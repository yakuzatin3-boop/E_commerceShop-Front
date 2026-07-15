import {
  createContext,
  useEffect,
  useState,
  useContext,
} from "react";

import {
  register,
  login,
  getuser,
  logout,
} from "../api/service/Auth.api";
import API from "../api/axiosapi/API";

const Authcontext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const data = await getuser();

      if (data) {
        setUser(data.user);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const Register = async (
    userData
  ) => {
    try {
      return await register(userData);
    } catch (error) {
      throw error;
    }
  };

  const Login = async (userData) => {
    try {
      const data = await login(userData);

      setUser(data.user);

      return data;
    } catch (error) {
      throw error;
    }
  };

  const Logout = () => {
    logout();
    setUser(null);
  };

  const updateProfile = async (userData) => {
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) throw new Error("No user id found");

      const res = await API.put(`/user/${userId}`, userData);
      const updatedUser = res?.data?.data || res?.data?.user || res?.data;

      setUser(updatedUser);
      return updatedUser;
    } catch (error) {
      throw error;
    }
  };

  return (
    <Authcontext.Provider
      value={{
        user,
        loading,
        Register,
        Login,
        Logout,
        updateProfile,
        setUser,
      }}
    >
      {children}
    </Authcontext.Provider>
  );
};

export const useAuth = () =>
  useContext(Authcontext);