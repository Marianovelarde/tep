import { Button ,Stack, useMediaQuery} from "@mui/material";
import { Link, Outlet } from "react-router-dom";


import EstudiantesLista from "../Pages/PageListaEstudiantes";

 import CompNavbar from "../Components/Navbar/CompNavbar";
import CompMenuTeacher from '../Components/LateralMenu/CompMenuTeacher'
import {useTheme} from "@mui/material";


const LayoutPublic = () => {


  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <div>

      <ResponsiveAppBar></ResponsiveAppBar>
      <EstudiantesLista></EstudiantesLista>

      {md && <CompMenuTeacher/>}
      <Stack marginLeft={md ? "300px" : "0px"}> 
      <CompNavbar/>
      

      <Outlet />
      </Stack>  
    </div>
  );
};
export default LayoutPublic;
