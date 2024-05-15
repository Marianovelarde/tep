import { Card, Stack, Typography, useMediaQuery } from "@mui/material"
import CompCircularProgress from "../Progress/CompCircularProgress"
import CompProgressActivities from "../Progress/CompProgressActivities"
import { useTheme } from "@emotion/react";

const CompCardGeneralStatistics = () => {
  const theme = useTheme();
  const xl = useMediaQuery(theme.breakpoints.up("xl"));

  return (
    <Card sx={{padding: xl ? "40px":"15px", paddingBottom: "80px", width: "200px", display: "flex", flexDirection:"column", alignItems: "center", justifyContent: "center"}}>
      <Typography variant="p" sx={{color:"#1F2633", marginBottom: "20px", fontSize: "20px"}}>Estadística general</Typography>

      <CompCircularProgress value={80}/>

      <Stack sx={{width: "100%", marginTop: "50px"}}>
      <Typography variant="p" sx={{color:"#1F2633", marginBottom: "5px", fontSize: "13px"}}>Contenido realizado con éxito</Typography>
      <CompProgressActivities value={80} statistics={true}/>

      <Typography variant="p" sx={{color:"#1F2633", marginTop: "20px", marginBottom: "5px", fontSize: "13px"}}>Contenido pendiente</Typography>
      <CompProgressActivities value={20} statistics={true} color="sextarian"/>
      </Stack>
    </Card>
  )
}

export default CompCardGeneralStatistics