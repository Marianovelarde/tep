import { Stack, Typography, useMediaQuery } from "@mui/material";

import CompTableExercisesStudent from "../../Components/Tables/CompTableExerciseStudent";
import { useTheme } from "@emotion/react";


const PageContent = () => {
  const theme = useTheme();
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  return (
    <Stack
      sx={{
  
      }}
    >
     
  

     
      <CompTableExercisesStudent />
    </Stack>
  );
};

export default PageContent;
