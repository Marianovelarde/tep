import { Stack, Typography, useMediaQuery } from "@mui/material";

import CompTableExercises from "../../Components/Tables/CompTableExercises";
import { useTheme } from "@emotion/react";


const PageContent = () => {
  const theme = useTheme();
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  return (
    <Stack
      sx={{
        background: "#EDEDED",
        padding: sm ? "20px" : "20px",
        paddingTop: "138px",
        display: "flex",
        alignItems: "start",
        gap: "40px",
      }}
    >
     
  

     
      <CompTableExercises />
    </Stack>
  );
};

export default PageContent;
