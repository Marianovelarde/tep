import { Button ,Stack, useMediaQuery} from "@mui/material";
import { Link, Outlet } from "react-router-dom";
<<<<<<< HEAD
import ResponsiveAppBar from "../components/NavBar/CompNavbar";

import EstudiantesLista from "../Pages/PageListaEstudiantes";
=======
 import CompNavbar from "../Components/Navbar/CompNavbar";
import CompMenuTeacher from '../Components/LateralMenu/CompMenuTeacher'
import {useTheme} from "@mui/material";

>>>>>>> 7aee66d7cb336948d6bca4b0a178c3e38417e567
const LayoutPublic = () => {


  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <div>
<<<<<<< HEAD
      <ResponsiveAppBar></ResponsiveAppBar>
      <EstudiantesLista></EstudiantesLista>
=======
      {md && <CompMenuTeacher/>}
      <Stack marginLeft={md ? "300px" : "0px"}> 
      <CompNavbar/>
      
>>>>>>> 7aee66d7cb336948d6bca4b0a178c3e38417e567
      <Outlet />
      </Stack>  
    </div>
  );
};
export default LayoutPublic;
