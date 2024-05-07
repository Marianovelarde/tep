import { Pagination, Stack, Typography } from "@mui/material";
import CompCardStudyMaterial from "../../Components/Cards/CompCardStudyMaterial";
import CompCardActivitiesStudent from "../../Components/Cards/CompCardActivitiesStudent";

const PageActivities = () => {
  return (
    <Stack
      sx={{
        background: "#EDEDED",
        padding: "50px",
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

      <Typography variant="h5" sx={{ color: "#1F2633" }}>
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
