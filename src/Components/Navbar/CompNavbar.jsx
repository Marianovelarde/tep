<<<<<<< HEAD
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import logo from "../../assets/imgLogin/LOGO.png";
import  InputSearch from "../inputs/CompInputSearch"
import { MenuItem, Select, Stack } from "@mui/material";
=======
import { AppBar, Stack, Typography, useMediaQuery } from "@mui/material"
import CompInputSearch from "../Inputs/CompInputSearch"
import iconComment from "../../assets/icons/iconComment.svg";
import iconNotification from "../../assets/icons/iconNotification.svg";
import CompTooltipNavBar from "../tooltip/CompTooltipNavBar"
>>>>>>> 7aee66d7cb336948d6bca4b0a178c3e38417e567
import CompTooltipAvatar from "../tooltip/CompTooltipAvatar";
import { useTheme } from "@emotion/react";
import menu from "../../assets/icons/menu.svg";
import { useState } from "react";
import CompMenuTeacher from "../LateralMenu/CompMenuTeacher";
import CompAcordeonMenu from "../LateralMenu/CompAcordeonMenu";

const CompNavbar = () => {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  const sm = useMediaQuery(theme.breakpoints.up("sm"));

  const [openMenuLateral, setOpenMenuLateral] = useState(false);

  return (
<<<<<<< HEAD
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
          <InputSearch width={"100%"} placeholder={"Buscar"} />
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
=======
    <>
<<<<<<< HEAD
    <AppBar sx={{width: md ? "calc(100% - 300px)" : "100%", height: "64px",maxHeight:'100%', display: "flex", flexDirection:"row", justifyContent: "space-between", alingItems:"center", position: "fixed", boxShadow:"0px 0px 5px 0px rgba(0,0,0,0.5)", paddingLeft: sm ? "40px" : "20px", paddingRight: sm ? "40px" : "20px",gap:"20px"}} backgroundColor="#164773" zIndex={0}>
=======
    <AppBar sx={{width: md ? "calc(100% - 300px)" : "100%", height: "64px", display: "flex", flexDirection:"row", justifyContent: "space-between", alingItems:"center", position: "fixed", boxShadow:"0px 0px 5px 0px rgba(0,0,0,0.5)", paddingLeft: sm ? "40px" : "20px", paddingRight: sm ? "40px" : "20px",gap:"20px"}} backgroundColor="#164773" zIndex={0}>
>>>>>>> 7aee66d7cb336948d6bca4b0a178c3e38417e567
>>>>>>> origin/development-guido

      <Stack sx={{ height: "100%", display: "flex", flexDirection:"row", justifyContent: md ? "left" : "space-between", alignItems: "center", gap:"100px",zIndex:4}}>
        {!md && <img src={menu} alt="" onClick={() => setOpenMenuLateral(!openMenuLateral)}/>}
        <Typography variant="h5" color="#F2F2F2" fontSize={!md && "14px"} fontWeight={!md && 600} textAlign="center" sx={{margin:'0px auto'}}>Hello,Teacher!</Typography>
        {
          md &&
          <>
            <CompInputSearch width={"338px"} placeholder={"Buscar"} />
            <CompAcordeonMenu  />
          </>
        }
      </Stack>

      <Stack sx={{height: "100%", display: "flex", flexDirection:"row", justifyContent: "start", alignItems: "center", gap: md ?"30px": "20px"}}>
        <CompTooltipNavBar icon={iconComment} text="Comentarios"/>
        <CompTooltipNavBar icon={iconNotification} text="Notificaciones"/>
        <CompTooltipAvatar zIndex={4}/>
      </Stack>

    </AppBar>

    {!md &&
      <Stack sx={{zIndex: 100}}>
        <CompMenuTeacher open={openMenuLateral} setOpen={setOpenMenuLateral}/>
      </Stack>
    }
    </>
  )
}

export default CompNavbar
