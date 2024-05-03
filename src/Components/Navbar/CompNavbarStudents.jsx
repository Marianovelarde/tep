import { AppBar, Stack, Typography } from "@mui/material"
import CompInputSearch from "../Inputs/CompInputSearch"
import iconComment from "../../assets/icons/iconComment.svg";
import iconNotification from "../../assets/icons/iconNotification.svg";
import CompTooltipNavBar from "../tooltip/CompTooltipNavBar"
import CompTooltipAvatar from "../tooltip/CompTooltipAvatar";

const CompNavbarStudents = () => {
  return (
    <AppBar sx={{width: "calc(100% - 300px)", height: "88px", display: "flex", flexDirection:"row", justifyContent: "space-between", alingItems:"center", position: "fixed", boxShadow:"0px 0px 5px 0px rgba(0,0,0,0.5)", paddingLeft: "340px", paddingRight: "40px"}} backgroundColor="#164773" zIndex={0}>

      <Stack sx={{height: "100%", display: "flex", flexDirection:"row", justifyContent: "start", alignItems: "center", gap:"40px"}}>
        <Typography variant="h5" color="#F2F2F2">Hello, Student</Typography>
        <CompInputSearch width={"100%"} placeholder={"Buscar"} />
        <Typography variant="p" color="#F2F2F2">Aula virtual</Typography>
      </Stack>

      <Stack sx={{height: "100%", display: "flex", flexDirection:"row", justifyContent: "start", alignItems: "center", gap:"30px"}}>
        <CompTooltipNavBar icon={iconComment} text="Comentarios"/>
        <CompTooltipNavBar icon={iconNotification} text="Notificaciones"/>
        <CompTooltipAvatar/>
      </Stack>

    </AppBar>
  )
}

export default CompNavbarStudents