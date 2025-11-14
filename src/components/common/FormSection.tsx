import { Box, Typography, Divider } from "@mui/material";

import { FormSectionProps } from "@/types/ui";

const FormSection = ({
  title,
  description,
  children,
  showDivider = false,
}: FormSectionProps) => {
  return (
    <Box sx={{ mb: 4 }}>
      {title && (
        <Typography
          variant="h6"
          sx={{
            color: "#0A1929",
            fontWeight: 600,
            mb: 1,
          }}
        >
          {title}
        </Typography>
      )}
      {description && (
        <Typography
          variant="body2"
          sx={{
            color: "#64748B",
            mb: 3,
          }}
        >
          {description}
        </Typography>
      )}
      {children}
      {showDivider && <Divider sx={{ mt: 4 }} />}
    </Box>
  );
};

export default FormSection;

