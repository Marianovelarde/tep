import { Pagination, Stack, Typography } from "@mui/material";
import CompCardStudyMaterial from "../Components/Cards/CompCardStudyMaterial.jsx"

const PageHomeStudent = () => {
  return (
    <Stack sx={{ background: "#EDEDED", minHeight: "calc(100vh - 88px)", padding: "50px", paddingBottom: "0px", display: "flex", alignItems: "start", gap:"40px" }}>

      <Typography variant="h5" sx={{color: "#1F2633"}}>Mi material de estudio</Typography>

      <CompCardStudyMaterial/>
      <CompCardStudyMaterial/>

      <Stack sx={{display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}> 
        <Pagination count={10} />
      </Stack>
    </Stack>
  )
}

export default PageHomeStudent