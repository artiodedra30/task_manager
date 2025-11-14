"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Divider,
  Typography,
  Link as MuiLink,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import Link from "next/link";

import {
  FormContainer,
  FormInput,
  PasswordInput,
  FormButton,
  FormAlert,
} from "@/components/common";
import { PublicRoute } from "@/components/auth";
import { RegisterFormData } from "@/types/auth";
import { useAuthStore } from "@/store/authStore";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<RegisterFormData>({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!agreedToTerms) {
      setError("Please agree to the Terms of Service and Privacy Policy");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);

        setSuccess("Account created successfully! Redirecting...");

        setTimeout(() => {
          const redirectPath = sessionStorage.getItem('redirectAfterLogin');
          sessionStorage.removeItem('redirectAfterLogin');
          
          router.push(redirectPath || "/dashboard");
        }, 1500);
      } else {
        setError(data.error || "Registration failed. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicRoute redirectIfAuthenticated>
      <FormContainer
      title="Create Account"
      subtitle="Get started with your free account today."
      leftSideContent={{
        title: "Start Managing",
        subtitle:
          "Join thousands of users who organize their work and achieve more every day.",
        features: [
          "Intuitive task management interface",
          "Real-time collaboration features",
          "Secure cloud synchronization",
        ],
      }}
    >
      {/* Error Alert */}
      {error && <FormAlert severity="error" message={error} />}

      {/* Success Alert */}
      {success && <FormAlert severity="success" message={success} />}

      {/* Register Form */}
      <Box component="form" onSubmit={handleSubmit}>
        <FormInput
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          autoComplete="email"
          autoFocus
          placeholder="you@example.com"
        />

        <PasswordInput
          label="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          autoComplete="new-password"
          placeholder="Create a strong password"
          showStrengthIndicator
        />

        <PasswordInput
          label="Confirm Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          autoComplete="new-password"
          placeholder="Re-enter your password"
        />

        {/* Terms Checkbox */}
        <FormControlLabel
          control={
            <Checkbox
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              sx={{
                color: "#3B82F6",
                "&.Mui-checked": {
                  color: "#1E3A8A",
                },
              }}
            />
          }
          label={
            <Typography variant="body2" sx={{ color: "#64748B" }}>
              I agree to the{" "}
              <MuiLink
                href="#"
                sx={{ color: "#3B82F6", textDecoration: "none" }}
              >
                Terms of Service
              </MuiLink>{" "}
              and{" "}
              <MuiLink
                href="#"
                sx={{ color: "#3B82F6", textDecoration: "none" }}
              >
                Privacy Policy
              </MuiLink>
            </Typography>
          }
          sx={{ mb: 3 }}
        />

        {/* Submit Button */}
        <FormButton type="submit" loading={loading}>
          Create Account
        </FormButton>

        {/* Divider */}
        <Divider sx={{ my: 4 }}>
          <Typography variant="body2" sx={{ color: "#94A3B8" }}>
            OR
          </Typography>
        </Divider>

        {/* Sign In Link */}
        <Box sx={{ textAlign: "center" }}>
          <Typography variant="body2" sx={{ color: "#64748B" }}>
            Already have an account?{" "}
            <Link href="/login" passHref legacyBehavior>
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
                Sign In
              </MuiLink>
            </Link>
          </Typography>
        </Box>
      </Box>
    </FormContainer>
    </PublicRoute>
  );
}
