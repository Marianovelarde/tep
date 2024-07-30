import { Box, Container, Typography } from "@mui/material";
import { useTheme } from "@emotion/react";

export const UnitTitle = ({ name }) => {
  const theme = useTheme()
  const isMobile = theme.breakpoints.down('sm')

  return (
    <Container>
      <Box>
        <Typography
          className="unit"
          sx={{
            fontSize: isMobile ? "1.2rem" : "2.2rem",
            position: "absolute",
            top: "0rem",
            left: 0,
            fontWeight: 700,
          }}
        >
          {name}
        </Typography>
      </Box>
    </Container>
  );
};