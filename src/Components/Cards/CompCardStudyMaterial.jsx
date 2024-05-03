import { Stack, Typography } from "@mui/material";
import imagen1 from "../../assets/imgCardsStudyMaterial/imagen1.png";
import CompLinearProgress from "../LinearProgress/CompLinearProgress";

const CompCardStudyMaterial = () => {
  return (
    <Stack sx={{ width: "100%", borderRadius: "20px"}} boxShadow="0px 0px 5px 0px rgba(0,0,0,0.5)">
      <Stack sx={{ position: "relative", width: "100%", height: "200px" }}>
        <img
          src={imagen1}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover", borderTopLeftRadius: "20px", borderTopRightRadius: "20px", }}
        />
        <Typography
          variant="h4"
          component="div"
          sx={{
            position: "absolute",
            bottom: 0,
            left: "20%",
            transform: "translate(-50%, -50%)",
            color: "#1F2633",
            textAlign: "center",
            width: "100%",
            fontWight: 700,
          }}
        >
          REAL WORD A1
        </Typography>
      </Stack>

      <Stack sx={{width: "100%", backgroundColor: "#ffffff", display: "flex", flexDirection: "row", alignItems: "start", justifyContent: "space-evenly", paddingTop: "20px", paddingBottom: "20px", borderBottomLeftRadius: "20px", borderBottomRightRadius: "20px",}}>

          <Stack>
            <Typography variant="p" sx={{color: "#303972", fontSize: "18px", fontWight: 700}}>Descripción</Typography>
            <Typography variant="p" sx={{fontSize: "14px", fontWight: 100, marginTop:"8px", color: "#A098AE"}}>Descripción material asignado</Typography>
          </Stack>

          <Stack sx={{display: "flex",  alignItems: "center", justifyContent: "center"}}>
            <Typography variant="p" sx={{fontWight: 700, color: "#A098AE"}}>Progreso</Typography>

            <Stack sx={{marginTop:"20px"}}>
              <CompLinearProgress value={50}/>
            </Stack>
          </Stack>

          <Stack sx={{display: "flex",  alignItems: "center", justifyContent: "center"}}>
            <Typography variant="p" sx={{fontWight: 700, color: "#A098AE"}}>Fecha de asignación</Typography>
            <Typography variant="p" sx={{fontSize: "14px", fontWight: 100, marginTop:"20px", color: "#A098AE"}}>12/02/2024</Typography>
          </Stack>

          <Typography variant="h6" sx={{fontWight: 700, color: "#475367", borderBottom: "1px solid #475367", cursor: "pointer", marginTop: "15px"}}>VER CONTENIDO</Typography>

      </Stack>
    </Stack>
  );
};

export default CompCardStudyMaterial;
