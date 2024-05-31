import { AppBar, Stack, Typography, useMediaQuery } from "@mui/material"
import CompInputSearch from "../Inputs/CompInputSearch"
import iconComment from "../../assets/icons/iconComment.svg";
import iconNotification from "../../assets/icons/iconNotification.svg";
import CompTooltipNavBar from "../tooltip/CompTooltipNavBar"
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
    <>
<<<<<<< HEAD
    <AppBar sx={{width: md ? "calc(100% - 300px)" : "100%", height: "64px",maxHeight:'100%', display: "flex", flexDirection:"row", justifyContent: "space-between", alingItems:"center", position: "fixed", boxShadow:"0px 0px 5px 0px rgba(0,0,0,0.5)", paddingLeft: sm ? "40px" : "20px", paddingRight: sm ? "40px" : "20px",gap:"20px"}} backgroundColor="#164773" zIndex={0}>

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
=======
      <AppBar sx={{ width: md ? "calc(100% - 300px)" : "100%", height: "64px", display: "flex", flexDirection: "row", justifyContent: "space-between", alingItems: "center", position: "fixed", boxShadow: "0px 0px 5px 0px rgba(0,0,0,0.5)", paddingLeft: sm ? "40px" : "20px", paddingRight: sm ? "40px" : "20px", gap: "20px" }} backgroundColor="#164773" zIndex={0}>

        <Stack sx={{ width: "100%", height: "100%", display: "flex", flexDirection: "row", justifyContent: md ? "start" : "space-between", alignItems: "center", gap: "40px" }}>
          {!md && <img src={menu} alt="" onClick={() => setOpenMenuLateral(!openMenuLateral)} />}
          <Typography variant="h5" color="#F2F2F2" fontSize={!md && "14px"} fontWeight={!md && 600} textAlign="center" sx={{ margin: '0px auto' }}>Hello,Teacher!</Typography>
          {
            md &&
            <>
              <CompInputSearch width={"100%"} placeholder={"Buscar"} />
              <Typography variant="p" color="#F2F2F2">Aula virtual</Typography>
            </>
          }
        </Stack>

        <Stack sx={{ height: "100%", display: "flex", flexDirection: "row", justifyContent: "start", alignItems: "center", gap: md ? "30px" : "20px" }}>
          <CompTooltipNavBar icon={iconComment} text="Comentarios" />
          <CompTooltipNavBar icon={iconNotification} text="Notificaciones" />
          <CompTooltipAvatar />
        </Stack>
>>>>>>> origin/development-guido

      </AppBar>

      {!md &&
        <Stack sx={{ zIndex: 100 }}>
          <CompMenuTeacher open={openMenuLateral} setOpen={setOpenMenuLateral} />
        </Stack>
      }
    </>
  )
}

export default CompNavbar