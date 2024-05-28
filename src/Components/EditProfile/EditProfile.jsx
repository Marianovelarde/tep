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
  const md = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: md ? "650px" : "100%",
        margin: md ? "5px auto" : "5px auto",
        padding: "20px",
        marginTop: md ? "80px" : "80px",
        alignItems: "center",
        boxSizing: "border-box",
      }}
    >
      <Stack
        sx={{
          alignItems: "center",
          display: "flex",
          height: "100%",
        }}
      >
        <Typography
          component="h1"
          sx={{
            width: { xs: "170px", md: "350px" },
            fontSize: md ? "18px" : "30px",
            fontWeight: "700",
            fontFamily: md ? "monserrat" : "inter",
            color: "#1f2633",
            lineHeight: "48px",
            margin:'10px auto',
            padding: xs ? '':  '10px 0px 5px 20px' 
          }}
        >
          Información general
        </Typography>
        <Typography
          sx={{
            width: md ? "350px" : "360px",
            height: "16px",
            color: "#484964",
            fontSize: md ? "16px" : "20px",
            fontFamily: "inter",
            lineHeight: "16px",
            margin: xs ? '5px 0px 5px 20px':'',
            padding: xs ? '':  '10px 0px 5px 20px' 
          }}
        >
          Mantén tu informacion actualizada
        </Typography>
        <Stack sx={{ alignItems: "center" }}>
          <Divider
            sx={{
              width: md ? "370px" : "90%",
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
                width: md ? "110px" : "250px",
                fontSize: md ? "16px" : "20px",
                fontFamily: md ? "monserrat" : "inter",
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
                margin: md ? "15px auto" : "20px auto",
              }}
            />
          </Stack>
          <Stack sx={{ alignItems: "center" }}>
            <Typography
              sx={{
                fontSize: md ? "12px" : "24px",
                fontFamily: md ? "monserrat" : "inter",
                fontWeight: "600",
                padding: "5px",
                margin: "15px auto",
                height: "22px",
              }}
            >
              Nombre de usuario
            </Typography>
            <Typography
              sx={{
                fontSize: md ? "11px" : "14px",
                fontFamily: md ? "monserrat" : "inter",
                fontWeight: "400",
                lineHeight: "19px",
                width: "65px",
                marginLeft: "15px",
                padding: "0px 15px",
                color: "grey",
              }}
            >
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
