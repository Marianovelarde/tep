import { Stack, Typography, useMediaQuery } from "@mui/material";

import CompTableExercises from "../../components/Tables/CompTableExercises";
import { useTheme } from "@emotion/react";
import CompCardStudyMaterial from "../../components/Cards/CompCardStudyMaterial";

const PageContent = () => {
  const theme = useTheme();
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  return (
    <Stack
      sx={{
        background: "#EDEDED",
        padding: sm ? "50px" : "20px",
        paddingTop: "138px",
        display: "flex",
        alignItems: "start",
        gap: "40px",
      }}
    >
      <Typography variant="h5" sx={{ color: "#1F2633" }}>
        Mi material de estudio
      </Typography>
      <CompCardStudyMaterial
        title="REAL WORD A1"
        progress={80}
        date="12/02/2024"
        content={false}
        color="quinary"
      />

      <Typography variant="h5" sx={{ color: "#1F2633", marginTop: "20px" }}>
        Contenido
      </Typography>
      <CompTableExercises />
    </Stack>
  );
};

export default PageContent;
