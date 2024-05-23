import { Outlet } from "react-router-dom"
import { Stack, useMediaQuery } from "@mui/material"
import CompNavbarStudents from "../components/NavBar/CompNavbarStudents"

import { useTheme } from "@emotion/react"
import CompLateralMenu from "../components/LateralMenu/CompLateralMenu"

const LayoutStudents = () => {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  
  return (
    <>
      {md && <CompLateralMenu></CompLateralMenu>}
      <Stack marginLeft={md ? "300px" : "0px"}> 
     <CompNavbarStudents></CompNavbarStudents>
        <Outlet />
      </Stack>
    </>
  )
}

export default LayoutStudents