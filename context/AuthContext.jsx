"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await axios.get("/api/auth/me", {
          withCredentials: true,
        });
        if (response.data?.success && response.data?.user) {
          setUser(response.data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Error fetching user:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const refreshUser = async () => {
    try {
      const response = await axios.get("/api/auth/me", {
        withCredentials: true,
      });

      if (response.data?.success && response.data?.user) {
        setUser(response.data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("Error refreshing user:", err);
    }
  };

  //******* logout function */
  const logout = async () => {
    try {
      const response = await axios.post("/api/auth/logout");
      if (response.data?.success) {
        setUser(null);
        toast.success('"با موفقیت از حساب کاربری خود خارج شدید"');
        router.push("/auth");
      }
    } catch (err) {
      console.log("خطای سمت سرور", err.message);
      toast.error("خروج از حساب با خطا مواجه شده");
    }
  };

  const value = {
    user,
    setUser,
    loading,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
