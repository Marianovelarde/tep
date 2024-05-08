import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import logo from "../../assets/imgLogin/LOGO.png";
import CompInputSearch from "../Inputs/CompInputSearch";
import { MenuItem, Select, Stack } from "@mui/material";
import CompTooltipAvatar from "../tooltip/CompTooltipAvatar";
import { useState } from "react";
import { Link } from "react-router-dom";

function ResponsiveAppBar() {
  const [valor, setValor] = useState("");

  return (
    <AppBar position="static" sx={{ paddingX: "60px" }}>
      <Toolbar
        disableGutters
        sx={{
          display: "flex",
          width: "100%",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="h6"
          noWrap
          component="a"
          href="#app-bar-with-responsive-menu"
          sx={{
            display: { xs: "none", md: "flex" },
          }}
        >
          <img
            src={logo}
            alt="LogoTEP"
            style={{ width: "103px", height: "63px" }}
          />
        </Typography>
        <Stack
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "50%",
          }}
        >
          <Typography fontSize={"30px"}>Hello, Teacher</Typography>
          <CompInputSearch width={"100%"} placeholder={"Buscar"} />
          <Select
            displayEmpty
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            inputProps={{ "aria-label": "Without label" }}
            sx={{
              color: "white",
              maxWidth: "200px",
              ".MuiSelect-icon": { color: "white" },
            }}
          >
            <MenuItem value="">Academico</MenuItem>

            <MenuItem value={10}>Evaluaciones</MenuItem>

            <MenuItem value={20}>Cursos</MenuItem>
            <MenuItem value={30}>Libros</MenuItem>
            <MenuItem value={40}>
              <Link
                to={"academicManagement"}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                Informes
              </Link>
            </MenuItem>
          </Select>
        </Stack>

        <Typography
          variant="h5"
          noWrap
          component="a"
          href="#app-bar-with-responsive-menu"
          sx={{
            display: { xs: "flex", md: "none" },
          }}
        >
          <img
            src={logo}
            alt="LogoTEP"
            style={{ width: "103px", height: "63px" }}
          />
        </Typography>

        <CompTooltipAvatar />
      </Toolbar>
    </AppBar>
  );
}
export default ResponsiveAppBar;
