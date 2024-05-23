import { Pagination, Stack, Typography, useMediaQuery } from "@mui/material";
import CompCardStudyMaterial from "../../components/Cards/CompCardStudyMaterial.jsx"
import { useTheme } from "@emotion/react";

const PageHomeStudent = () => {

  const theme = useTheme();
  const sm = useMediaQuery(theme.breakpoints.up("sm"));

  return (
    <Stack sx={{ background: "#EDEDED", padding: sm ? "50px" : "20px", paddingTop: "138px", display: "flex", alignItems: "start", gap:"40px" }}>

       <CompCardStudyMaterial/>
       <CompCardStudyMaterial/>

      <CompCardStudyMaterial title="REAL WORD A1" progress={80} date="12/02/2024" color="primary" link="/homeStudent/content"/>
      <CompCardStudyMaterial title="REAL WORD A2" progress={20} date="12/04/2024" color="primary" link="/homeStudent/content"/>

    </Stack>
  )
}

export default PageHomeStudent