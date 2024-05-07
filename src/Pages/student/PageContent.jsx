import { Stack, Typography } from "@mui/material";
import CompCardStudyMaterial from "../../Components/Cards/CompCardStudyMaterial";
import CompTableExercises from "../../Components/Tables/CompTableExercises";

const PageContent = () => {
  return (
    <Stack sx={{ background: "#EDEDED", padding: "50px", paddingTop: "138px", display: "flex", alignItems: "start", gap:"40px" }}>
      <Typography variant="h5" sx={{color: "#1F2633"}}>Mi material de estudio</Typography>
      <CompCardStudyMaterial title="REAL WORD A1" progress={80} date="12/02/2024" content={false} color="quinary"/>

      <Typography variant="h5" sx={{color: "#1F2633", marginTop: "20px"}}>Contenido</Typography>
      <CompTableExercises />
    </Stack>

  )
}

export default PageContent