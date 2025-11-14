import { ReactNode } from "react";
import { Button, ButtonProps, CircularProgress } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";

interface FormButtonProps extends ButtonProps {
  loading?: boolean;
  showArrow?: boolean;
  children: ReactNode;
}

const FormButton = ({
  loading = false,
  showArrow = true,
  children,
  disabled,
  ...buttonProps
}: FormButtonProps) => {
  return (
    <Button
      fullWidth
      variant="contained"
      size="large"
      disabled={disabled || loading}
      endIcon={!loading && showArrow && <ArrowForward />}
      {...buttonProps}
      sx={{
        py: 1.75,
        backgroundColor: "#1E3A8A",
        textTransform: "none",
        fontSize: "1rem",
        fontWeight: 600,
        borderRadius: 2,
        boxShadow: "0 4px 12px rgba(30, 58, 138, 0.4)",
        "&:hover": {
          backgroundColor: "#1E40AF",
          boxShadow: "0 6px 16px rgba(30, 58, 138, 0.5)",
        },
        "&:disabled": {
          backgroundColor: "#94A3B8",
        },
        ...buttonProps.sx,
      }}
    >
      {loading ? <CircularProgress size={24} sx={{ color: "white" }} /> : children}
    </Button>
  );
};

export default FormButton;

