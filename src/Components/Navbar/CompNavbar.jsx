import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";
import logo from "../../assets/imgLogin/LOGO.png";
import CompInputSearch from "../Inputs/CompInputSearch";
import { MenuItem, Select, Stack } from "@mui/material";

function ResponsiveAppBar() {
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const [valor, setValor] = React.useState("");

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
            sx={{ color: "white", maxWidth: "200px" }}
          >
            <MenuItem value="">Academico</MenuItem>

            <MenuItem value={10}>Evaluaciones</MenuItem>

            <MenuItem value={20}>Cursos</MenuItem>
            <MenuItem value={30}>Libros</MenuItem>
            <MenuItem value={40}>Informes</MenuItem>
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

        <Box sx={{ flexGrow: 0 }}>
          <Tooltip title="Open settings">
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
            </IconButton>
          </Tooltip>
          <Menu
            sx={{ mt: "45px" }}
            id="menu-appbar"
            anchorEl={anchorElUser}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
          ></Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
export default ResponsiveAppBar;
