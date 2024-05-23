import { Pagination, Stack, Typography, useMediaQuery } from "@mui/material";

import CompCardActivitiesStudent from "../../components/Cards/CompCardActivitiesStudent";
import { useTheme } from "@emotion/react";
import CompCardStudyMaterial from "../../components/Cards/CompCardStudyMaterial";

const PageActivities = () => {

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
      <Typography variant="h5" sx={{ color: "#1F2633"}} fontSize={!sm && "16px"} >
        Mi material de estudio
      </Typography>
      <CompCardStudyMaterial
        title="REAL WORD A1"
        progress={80}
        date="12/02/2024"
        content={false}
        color="quinary"
      />

      <Typography variant="h5" sx={{ color: "#1F2633" }} fontSize={!sm && "16px"} >
        Actividades Asignada
      </Typography>
      
      <CompCardActivitiesStudent state="En progreso" date="12/03/2024" value={50} />
      <CompCardActivitiesStudent state="Sin iniciar" date="20/05/2024" value={0}/>

      <Stack sx={{display: "flex", alignItems: "center", justifyContent: "center", width: "100%", marginTop: "10px" }}> 
        <Pagination count={10} />
      </Stack>
    </Stack>
  );
};

export default PageActivities;
