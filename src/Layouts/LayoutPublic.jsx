import { Button } from "@mui/material";
import { Link, Outlet } from "react-router-dom";
import ResponsiveAppBar from "../components/NavBar/CompNavbar";

import EstudiantesLista from "../Pages/PageListaEstudiantes";
const LayoutPublic = () => {
  return (
    <div>
      <ResponsiveAppBar></ResponsiveAppBar>
      <EstudiantesLista></EstudiantesLista>
      <Outlet />
    </div>
  );
};
export default LayoutPublic;
