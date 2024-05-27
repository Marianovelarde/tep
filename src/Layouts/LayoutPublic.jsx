import { Button, Stack, useMediaQuery } from "@mui/material";
import { Link, Outlet } from "react-router-dom";
import CompNavbarStudents from "../components/NavBar/CompNavbarStudents";
import CompMenuTeacher from '../components/LateralMenu/CompMenuTeacher'
import { useTheme } from "@mui/material";

const LayoutPublic = () => {


  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <div>
      {md && <CompMenuTeacher />}
      <Stack marginLeft={md ? "300px" : "0px"}>
      <CompNavbarStudents></CompNavbarStudents>
      

        <Outlet />
      </Stack >
    </div >
  );
};
export default LayoutPublic;
