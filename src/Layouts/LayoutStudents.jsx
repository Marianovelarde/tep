import { Outlet } from "react-router-dom"
import { Stack } from "@mui/material"
import CompNavbarStudents from "../Components/Navbar/CompNavbarStudents"
import CompLateralMenu from "../Components/LateralMenu/CompLateralMenu"

const LayoutStudents = () => {
  return (
    <>
      <CompLateralMenu/>
      <Stack marginLeft="300px"> 
        <CompNavbarStudents/>
        <Outlet />
      </Stack>
    </>
  )
}

export default LayoutStudents