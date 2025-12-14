// src/Components/useAuthHook.ts
import {jwtDecode} from "jwt-decode"; // CHANGED: default import
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface User
{
  user_id: number;
  firstName:  string;
  lastName: string;
  email: string;
  role: string;
}

// useAuth.ts
export const useAuth = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const decoded: any = jwtDecode(token);
      // CHANGED: support multiple claim names
      const id = Number(decoded?.user_id ?? decoded?.userId ?? decoded?.sub ?? null);
      if (!id) {
        throw new Error("Invalid token payload");
      }
      setUser(decoded);
    } catch (error) {
      localStorage.removeItem("token");
      navigate("/login");
    }
  }, [navigate]);

  return user;
};
