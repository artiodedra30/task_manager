"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Box, CircularProgress } from "@mui/material";

import { useAuthStore } from "@/store/authStore";

interface PublicRouteProps {
  children: React.ReactNode;
  redirectIfAuthenticated?: boolean;
  redirectTo?: string;
}

const PublicRoute = ({ 
  children, 
  redirectIfAuthenticated = true,
  redirectTo = "/dashboard" 
}: PublicRouteProps) => {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(redirectIfAuthenticated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!redirectIfAuthenticated) {
      setIsChecking(false);
      return;
    }

    const checkAuth = () => {
      if (isAuthenticated) {
        const redirectPath = sessionStorage.getItem('redirectAfterLogin');
        sessionStorage.removeItem('redirectAfterLogin');
        
        router.push(redirectPath || redirectTo);
      } else {
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [router, redirectIfAuthenticated, redirectTo, isAuthenticated]);

  if (isChecking) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A1929",
        }}
      >
        <CircularProgress size={60} sx={{ color: "#3B82F6" }} />
      </Box>
    );
  }

  return <>{children}</>;
};

export default PublicRoute;

