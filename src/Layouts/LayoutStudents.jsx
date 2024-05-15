import { Outlet } from "react-router-dom"
import { Stack, useMediaQuery } from "@mui/material"
import CompNavbarStudents from "../Components/Navbar/CompNavbarStudents"
import CompLateralMenu from "../Components/LateralMenu/CompLateralMenu"
import { useTheme } from "@emotion/react"

const LayoutStudents = () => {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  
  return (
    <>
      {md && <CompLateralMenu/>}
      <Stack marginLeft={md ? "300px" : "0px"}> 
        <CompNavbarStudents/>
        <Outlet />
      </Stack>
    </>
  )
}

export default LayoutStudents