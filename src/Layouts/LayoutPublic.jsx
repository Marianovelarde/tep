import { Button } from "@mui/material";
import { Outlet } from "react-router-dom";
const LayoutPublic = () => {
  return (
    <div>
      Aqui va el navbar
      <Button>Hola</Button>
      <Outlet />
    </div>
  );
};
export default LayoutPublic;
