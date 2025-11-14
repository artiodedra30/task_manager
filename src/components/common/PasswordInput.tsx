import { useState, forwardRef } from "react";
import {
  TextField,
  Typography,
  Box,
  IconButton,
  InputAdornment,
  TextFieldProps,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

interface PasswordInputProps extends Omit<TextFieldProps, 'type' | 'variant'> {
  label?: string;
  showStrengthIndicator?: boolean;
}

const PasswordInput = forwardRef<HTMLDivElement, PasswordInputProps>(
  ({ label = "Password", showStrengthIndicator = false, value, ...textFieldProps }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    const passwordStrength = (password: string) => {
      if (!password || password.length === 0) return { strength: 0, label: "" };
      if (password.length < 6) return { strength: 1, label: "Weak" };
      if (password.length < 10) return { strength: 2, label: "Medium" };
      return { strength: 3, label: "Strong" };
    };

    const passwordValue = typeof value === 'string' ? value : String(value || '');
    const strength = passwordStrength(passwordValue);

    return (
      <Box sx={{ mb: 3 }}>
        {label && (
          <Typography
            variant="body2"
            sx={{
              color: "#0A1929",
              fontWeight: 600,
              mb: 1,
            }}
          >
            {label}
          </Typography>
        )}
        <TextField
          ref={ref}
          fullWidth
          type={showPassword ? "text" : "password"}
          value={value}
          {...textFieldProps}
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "#F8FAFC",
              borderRadius: 2,
              "& fieldset": {
                borderColor: "#E2E8F0",
              },
              "&:hover fieldset": {
                borderColor: "#3B82F6",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#3B82F6",
                borderWidth: 2,
              },
            },
            ...textFieldProps.sx,
          }}
          InputProps={{
            ...textFieldProps.InputProps,
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={togglePasswordVisibility}
                  edge="end"
                  sx={{ color: "#64748B" }}
                  tabIndex={-1}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        {showStrengthIndicator && passwordValue && (
          <Box sx={{ mt: 1 }}>
            <Box sx={{ display: "flex", gap: 1, mb: 0.5 }}>
              {[1, 2, 3].map((level) => (
                <Box
                  key={level}
                  sx={{
                    flex: 1,
                    height: 4,
                    borderRadius: 1,
                    backgroundColor:
                      strength.strength >= level
                        ? strength.strength === 1
                          ? "#EF4444"
                          : strength.strength === 2
                          ? "#F59E0B"
                          : "#10B981"
                        : "#E2E8F0",
                    transition: "all 0.3s",
                  }}
                />
              ))}
            </Box>
            <Typography variant="caption" sx={{ color: "#64748B" }}>
              Password strength: {strength.label}
            </Typography>
          </Box>
        )}
      </Box>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;

