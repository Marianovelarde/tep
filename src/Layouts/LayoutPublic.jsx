import { Button, Stack, useMediaQuery } from "@mui/material";
import { Link, Outlet } from "react-router-dom";
<<<<<<< HEAD
import CompNavbar from "../Components/Navbar/CompNavbar";
import CompMenuTeacher from '../Components/LateralMenu/CompMenuTeacher'
import {useTheme} from "@mui/material";

=======
import CompNavbarStudents from "../components/NavBar/CompNavbarStudents";
import CompMenuTeacher from '../components/LateralMenu/CompMenuTeacher'
import { useTheme } from "@mui/material";
>>>>>>> origin/development-guido

const LayoutPublic = () => {


  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <div>
<<<<<<< HEAD
      {md && <CompMenuTeacher/>}
      <Stack marginLeft={md ? "300px" : "0px"}> 
      <CompNavbar/>
      <Outlet />
      </Stack>  
    </div>
=======
      {md && <CompMenuTeacher />}
      <Stack marginLeft={md ? "300px" : "0px"}>
      <CompNavbarStudents></CompNavbarStudents>
      

        <Outlet />
      </Stack >
    </div >
>>>>>>> origin/development-guido
  );
};
export default LayoutPublic;
