import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";

const ProtectedRoutes = () => {
  const navigate = useNavigate();
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const verifyToken = () => {
      const token = localStorage.getItem("token");
      const isLoggedIn: boolean = localStorage.getItem("isLoggedIn") === "True";
      
      if (!token || !isLoggedIn) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const parts = token.split('.');
        if (parts.length !== 3)  {
           toast.error("Please Login again.");
          navigate("/login", { replace: true });
          }
        
        const decoded = jwtDecode<{ exp: number }>(token);
        console.log("Decoded token:", decoded);
        if (decoded.exp * 1000 < Date.now()){ 
          localStorage.removeItem("token");
          toast.error("Please Login again.");
        }
        ;
        if( localStorage.getItem("isLoggedIn") !== "True"){
        navigate("/login", { replace: true });
        }

        // If all checks pass
        setIsValid(true);
      } catch (error) {
        localStorage.removeItem("token");
        toast.error(error instanceof Error ? error.message : "Invalid session");
        navigate("/login", { replace: true });
      } 
    };

    verifyToken();
  }, [navigate]);

  return isValid ? <Outlet /> : null;
};

export default ProtectedRoutes;