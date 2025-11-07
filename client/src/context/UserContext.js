import { createContext, useContext, useEffect, useState } from "react";
import { user } from "../api/userAPI";
import axios from "axios";
import { BASE_URL } from "../config";

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used inside a UserProvider");
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [company, setCompany] = useState(null);

  const getUserInfo = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUserInfo(null);
      setLoading(false);
      return;
    }

    try {
      const data = await user(); 
      console.log("User loaded:", data);
      setUserInfo(data);
    } catch (err) {
      console.error("Failed to fetch user:", err.response?.data || err.message);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        setUserInfo(null);
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUserInfo(null);
  };

  useEffect(() => {
    axios
      .get(`${BASE_URL}/companyDetails`)
      .then((res) => {
        if (res.data?.status && res.data.data.length > 0) {
          setCompany(res.data.data[0]);
        }
      })
      .catch((err) => {
        console.error("Error fetching company details:", err);
      });
  }, []);

  useEffect(() => {
    getUserInfo();
  }, []);

  return (
    <UserContext.Provider value={{ userInfo, loading, company, getUserInfo, logout }}>
      {children}
    </UserContext.Provider>
  );
};
