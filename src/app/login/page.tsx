"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Divider, Typography, Link as MuiLink } from "@mui/material";
import Link from "next/link";
import { useForm } from "react-hook-form";

import {
  FormContainer,
  FormInput,
  PasswordInput,
  FormButton,
  FormAlert,
} from "@/components/common";
import { PublicRoute } from "@/components/auth";
import { LoginFormData } from "@/types/auth";
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();
  const { register, handleSubmit } = useForm<LoginFormData>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok) {
        setUser(responseData.user);
        
        const redirectPath = sessionStorage.getItem('redirectAfterLogin');
        sessionStorage.removeItem('redirectAfterLogin');
        
        router.push(redirectPath || "/dashboard");
      } else {
        setError(responseData.error || "Login failed. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicRoute redirectIfAuthenticated>
      <FormContainer
      title="Sign In"
      subtitle="Welcome back! Please enter your credentials."
      leftSideContent={{
        title: "Task Manager",
        subtitle:
          "Stay organized, boost productivity, and manage your tasks efficiently.",
        features: [
          { number: "10K+", label: "Active Users" },
          { number: "50K+", label: "Tasks Completed" },
          { number: "99%", label: "Satisfaction" },
        ],
      }}
    >
      {/* Error Alert */}
      {error && <FormAlert severity="error" message={error} />}

      {/* Login Form */}
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <FormInput
          label="Email Address"
          type="email"
          {...register("email")}
          required
          autoComplete="email"
          autoFocus
          placeholder="you@example.com"
        />

        <PasswordInput
          label="Password"
          {...register("password")}
          required
          autoComplete="current-password"
          placeholder="Enter your password"
        />

        {/* Submit Button */}
        <FormButton type="submit" loading={loading}>
          Sign In
        </FormButton>

        {/* Divider */}
        <Divider sx={{ my: 4 }}>
          <Typography variant="body2" sx={{ color: "#94A3B8" }}>
            OR
          </Typography>
        </Divider>

        {/* Sign Up Link */}
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="body2" sx={{ color: "#64748B" }}>
            Don&apos;t have an account?{" "}
            <Link href="/register" passHref legacyBehavior>
              <MuiLink
                sx={{
                  color: "#3B82F6",
                  fontWeight: 600,
                  textDecoration: "none",
                  "&:hover": {
                    textDecoration: "underline",
                  },
                }}
              >
                Create Account
              </MuiLink>
            </Link>
          </Typography>
        </Box>
      </Box>
    </FormContainer>
    </PublicRoute>
  );
}
