import { Pagination, Stack, Typography } from "@mui/material";
 import CompCardStudyMaterial from "../../Components/Cards/CompCardStudyMaterial.jsx"

const PageHomeStudent = () => {
  return (
    <Stack sx={{ background: "#EDEDED", padding: "50px", paddingTop: "138px", display: "flex", alignItems: "start", gap:"40px" }}>

       <Typography variant="h5" sx={{color: "#1F2633"}}>Mi material de estudio</Typography>

       <CompCardStudyMaterial/>
       <CompCardStudyMaterial/>

       <Stack sx={{display: "flex", alignItems: "center", justifyContent: "center", width: "100%", marginTop: "10px" }}> 
         <Pagination count={10} />
       </Stack>
       <Stack sx={{display: "flex", alignItems: "center", justifyContent: "center", width: "100%", marginTop: "10px" }}>
        <ChatWindow/>
         </Stack>
    </Stack>
  )
}

export default PageHomeStudent