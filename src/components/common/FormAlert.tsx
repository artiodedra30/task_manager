import { Alert, AlertProps } from "@mui/material";

interface FormAlertProps extends AlertProps {
  message: string;
}

const FormAlert = ({ message, severity = "error", ...alertProps }: FormAlertProps) => {
  const severityStyles = {
    error: {
      backgroundColor: "#FEE2E2",
      color: "#991B1B",
      iconColor: "#DC2626",
    },
    success: {
      backgroundColor: "#D1FAE5",
      color: "#065F46",
      iconColor: "#10B981",
    },
    warning: {
      backgroundColor: "#FEF3C7",
      color: "#92400E",
      iconColor: "#F59E0B",
    },
    info: {
      backgroundColor: "#DBEAFE",
      color: "#1E3A8A",
      iconColor: "#3B82F6",
    },
  };

  const styles = severityStyles[severity];

  return (
    <Alert
      severity={severity}
      {...alertProps}
      sx={{
        mb: 3,
        borderRadius: 2,
        backgroundColor: styles.backgroundColor,
        color: styles.color,
        "& .MuiAlert-icon": { color: styles.iconColor },
        ...alertProps.sx,
      }}
    >
      {message}
    </Alert>
  );
};

export default FormAlert;

