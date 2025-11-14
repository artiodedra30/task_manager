"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useAuthStore } from "@/store/authStore";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    const checkAuth = () => {
      if (!isAuthenticated) {
        sessionStorage.setItem('redirectAfterLogin', pathname);
        router.push('/login');
      } else {
        setIsAuthorized(true);
      }  
      setIsChecking(false);
    };

    checkAuth();
  }, [router, pathname, isAuthenticated]);

  if (isChecking) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A1929",
        }}
      >
        <CircularProgress size={60} sx={{ color: "#3B82F6", mb: 2 }} />
        <Typography variant="h6" sx={{ color: "#fff" }}>
          Loading...
        </Typography>
      </Box>
    );
  }

  if (isAuthorized) {
    return <>{children}</>;
  }

  return null;
};

export default ProtectedRoute;

