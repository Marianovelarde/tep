import { Button } from "@mui/material";
import { Outlet } from "react-router-dom";

import DenseAppBar from "../components/NavBar/NavBar";

import "../components/NavBar/NavBar.css"


const LayoutPublic = () => {
  return (
    <div>
    
      <DenseAppBar/>
      Aqui va el navbar
    <Button>Hola</Button>
      
      
      <Outlet />  
      
  
    </div>
  );
};
export default LayoutPublic;
