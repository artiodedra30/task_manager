import { Box, Container, Typography } from "@mui/material";

import { FormContainerProps } from "@/types/ui";

const FormContainer = ({
  children,
  title,
  subtitle,
  leftSideContent,
}: FormContainerProps) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        backgroundColor: "#0A1929",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.03,
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 70px)`,
        }}
      />

      {leftSideContent && (
        <Box
          sx={{
            flex: 1,
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            justifyContent: "center",
            padding: 8,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Typography
            variant="h2"
            sx={{
              color: "white",
              fontWeight: 800,
              mb: 2,
              letterSpacing: "-0.02em",
            }}
          >
            {leftSideContent.title}
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              fontWeight: 400,
              maxWidth: 500,
              lineHeight: 1.6,
              mb: leftSideContent.features ? 6 : 0,
            }}
          >
            {leftSideContent.subtitle}
          </Typography>
          {leftSideContent.features && (
            <Box
              sx={{
                mt: 6,
                display: "flex",
                gap: 4,
                flexWrap: "wrap",
              }}
            >
              {leftSideContent.features.map((item, index) => {
                if (typeof item === "string") {
                  return (
                    <Typography
                      key={index}
                      variant="body1"
                      sx={{ color: "rgba(255, 255, 255, 0.8)" }}
                    >
                      • {item}
                    </Typography>
                  );
                } else {
                  return (
                    <Box key={index}>
                      <Typography
                        variant="h4"
                        sx={{ color: "#3B82F6", fontWeight: 700 }}
                      >
                        {item.number}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "rgba(255, 255, 255, 0.6)", mt: 0.5 }}
                      >
                        {item.label}
                      </Typography>
                    </Box>
                  );
                }
              })}
            </Box>
          )}
        </Box>
      )}

      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: { xs: 2, sm: 4 },
          position: "relative",
          zIndex: 1,
        }}
      >
        <Container maxWidth="sm">
          <Box
            sx={{
              backgroundColor: "white",
              borderRadius: 3,
              padding: { xs: 3, sm: 5 },
              boxShadow: "0 20px 80px rgba(0, 0, 0, 0.3)",
            }}
          >
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h4"
                sx={{
                  color: "#0A1929",
                  fontWeight: 700,
                  mb: 1,
                }}
              >
                {title}
              </Typography>
              {subtitle && (
                <Typography
                  variant="body1"
                  sx={{
                    color: "#64748B",
                  }}
                >
                  {subtitle}
                </Typography>
              )}
            </Box>

            {children}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default FormContainer;

