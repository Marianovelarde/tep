import { Button, Divider, Paper, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import React from "react";

const CompCards = () => {

  const theme= useTheme()
  const xs= useMediaQuery(theme.breakpoints.down('sm'))
  
  return (
    
    <Stack
      sx={{
        width:xs?'90%': "100%",
        height: "120px",
        marginBottom: "20px",
        minWidth: "480px",
        maxWidth:'1200px',
        m:'5%'
      }}
    >

      <Paper
        variant="outlined"
        width={"100%"}
        sx={{
          padding: "18px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          borderRadius: "10px",
        }}
      >
        <Stack sx={{ marginRight: "30px" }}>
          <img
            src="https://img.freepik.com/free-photo/smiling-young-business-woman-glasses-with-pen-clipboard_155003-16271.jpg?t=st=1714689314~exp=1714692914~hmac=b3690649ae87383576e431a16e0dd6e8a853690df227b42f761428cebbfd84ac&w=740"
            alt=""
            style={{ width: "185px", height: "230px" }}
          />
        </Stack>
        <Stack sx={{ width: "80%" }}>
          <Typography
            sx={{ fontWeight: 600, fontSize: "20px", marginBottom: "20px" }}
            color={"primary"}
          >
            PRE-JUNIOR
          </Typography>

          <Divider></Divider>
          <Typography
            sx={{ fontWeight: 600, fontSize: "14px", marginTop: "20px" }}
            color={"primary"}
          >
            Profesor:
          </Typography>
          <Typography
            sx={{ fontWeight: 600, fontSize: "14px", marginTop: "20px" }}
            color={"primary"}
          >
            Inicio:
          </Typography>
          <Typography
            sx={{ fontWeight: 600, fontSize: "14px", marginTop: "20px" }}
            color={"primary"}
          >
            Duracion:
          </Typography>
          <Button
            disableElevation
            color="secondary"
            sx={{
              width: "127px",
              height: "37px",
              borderRadius: "20px",
              padding: "0px ",
              marginTop: "20px",
            }}
          >
            <Typography sx={{ fontSize: "14px" }}>INICIAR CLASE</Typography>
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
};

export default CompCards;
