import {
  Avatar,
  Box,
  Divider,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React from "react";
import ImgAvatar from "../chatWindow/Chat/Avatar";
import InputChangesProfile from "./InputChangesProfile";
import { useTheme } from "@mui/material";

export default function EditProfile() {
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const md = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box sx={{ width: "100%", marginTop: xs ?'50px': "150px",maxWidth: xs ? '420px':'100%',alignItems:'center',marginTop:{xs:'80px'} }}>
      <Stack
        sx={{
          alignItems: "center",
          display: "flex",
          heigth:'100%'
          
        }}
      >
        <Typography
          component="h1"
          sx={{
            width: { xs: "171px", md: "350px" },
            fontSize: xs ? "16px" : "30px",
            fontWeight: "700",
            fontFamily: xs ? "monserrat" : "inter",
            color: "#1f2633",
            marginLeft: "30px",
            lineHeight: "48px",
          }}
        >
          Información general
        </Typography>
        <Typography
          sx={{
            width: xs ? "250" : "360px",
            heigth: "16px",
            color: "#484964",
            fontSize: xs ? "12px" : "20px",
            fontFamily: "inter",
            lineHeigth: "16px",
          }}
        >
          Mantén tu informacion actualizada
        </Typography>
        <Stack sx={{ alignItems: "center" }}>
          <Divider
            sx={{
              width: xs ? "370px" : "1468px",
              color: "1px solid grey",
              margin: "10px",
            }}
          />
        </Stack>
      </Stack>
      <Stack
        sx={{
          display: "flex",
        }}
      >
        <Box
          sx={{
            alignItems: "center",
            padding: "10px",
          }}
        >
          <Stack
            sx={{
              alignItems: "center",
              justifyContent: "center",
              width: "120px",
              margin: "auto",
            }}
          >
            <Typography
              sx={{
                width: xs ? "110px" : "250px",
                fontSize: xs ? "16px" : "20px",
                fontFamily: { xs: "monserrat" },
                margin: "10px auto",
              }}
            >
              Profile Picture
            </Typography>
          </Stack>
          <Stack sx={{ alignItems: "center", justifyContent: "center" }}>
            <Avatar
              src={ImgAvatar}
              sx={{
                margin: xs ? "15px auto" : "20px auto",
              }}
            />
          </Stack>
          <Stack sx={{ alignItems: "center" }}>
            <Typography
              sx={{
                fontSize: xs ? "12px" : "24px",
                fontFamily: xs ? "monserrat" : "inter",
                fontWeight: "600",
                padding: "5px",
                marginleft: " 15px auto ",
                heigth: "22px",
              }}
            >
              {" "}
              Nombre de usuario
            </Typography>
            <Typography
              sx={{
                fontSize: xs ? "11px" : "14px",
                fontFamily: xs ? "monserrat" : "inter",
                fontWeight: "400",
                lineHeight: "19px",
                width: "65px",
                marginLeft: "15px",
                padding: " 0px 15px",
                color: "grey",
              }}
            >
              {" "}
              Estudiante
            </Typography>
          </Stack>
        </Box>
      </Stack>

      <Stack>
        <InputChangesProfile />
      </Stack>
    </Box>
  );
}
