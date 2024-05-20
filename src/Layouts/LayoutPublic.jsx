import { Button ,Stack, useMediaQuery} from "@mui/material";
import { Link, Outlet } from "react-router-dom";
import CompNavbar from "../Components/Navbar/CompNavbar";
//  import CompLateralMenu from "../Components/LateralMenu/CompLateralMenu" 
import CompMenuTeacher from '../Components/LateralMenu/CompMenuTeacher'
import {useTheme} from "@mui/material";

const LayoutPublic = () => {


  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <div>
      {md && <CompMenuTeacher/>}
      <Stack marginLeft={md ? "300px" : "0px"}> 
      <CompNavbar />
      
      <Outlet />
      </Stack>  
    </div>
  );
};
export default LayoutPublic;
