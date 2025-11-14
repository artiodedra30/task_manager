import { TextField, Typography, Box, TextFieldProps } from "@mui/material";
import { forwardRef } from "react";

interface FormInputProps extends Omit<TextFieldProps, 'variant'> {
  label?: string;
  helperTextContent?: string;
}

const FormInput = forwardRef<HTMLDivElement, FormInputProps>(
  ({ label, helperTextContent, ...textFieldProps }, ref) => {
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
        />
        {helperTextContent && (
          <Typography
            variant="caption"
            sx={{ color: "#64748B", mt: 0.5, display: "block" }}
          >
            {helperTextContent}
          </Typography>
        )}
      </Box>
    );
  }
);

FormInput.displayName = "FormInput";

export default FormInput;

