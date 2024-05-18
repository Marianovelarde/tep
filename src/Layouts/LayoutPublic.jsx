import { Button } from "@mui/material";
import { Link, Outlet } from "react-router-dom";
import ResponsiveAppBar from "../components/NavBar/CompNavbar";

import PageAcademicoInicio from "../Pages/PageAcademicoInicio";
const LayoutPublic = () => {
  return (
    <div>
      <ResponsiveAppBar></ResponsiveAppBar>
     <PageAcademicoInicio></PageAcademicoInicio>
      <Outlet />
    </div>
  );
};
export default LayoutPublic;
