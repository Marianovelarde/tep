import { Button } from "@mui/material";
import { Link, Outlet } from "react-router-dom";
import CompNavbar from "../Components/Navbar/CompNavbar";

const LayoutPublic = () => {
  return (
    <div>
      <CompNavbar />
      
      <Outlet />
    </div>
  );
};
export default LayoutPublic;
