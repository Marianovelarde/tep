import {
  Avatar,
  Box,
  Divider,
  Stack,
  Typography,
  useMediaQuery,
  Button,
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
    <Box
      sx={{
        width: "100%",
        maxWidth: "700px",
        margin: "0 auto",
        padding: "20px",
        marginTop: "80px",
        boxSizing: "border-box",
        backgroundColor: "#fff",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      <Stack
        sx={{
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Typography
          component="h1"
          sx={{
            fontSize: md ? "24px" : "30px",
            fontWeight: "700",
            fontFamily: "Montserrat",
            color: "#1f2633",
            lineHeight: "48px",
            margin: "10px 0",
          }}
        >
          Información general
        </Typography>
        <Typography
          sx={{
            fontSize: md ? "16px" : "18px",
            color: "#606C80",
            fontFamily: "Inter",
            marginBottom: "10px",
          }}
        >
          Mantén tu información actualizada
        </Typography>
        <Divider sx={{ width: "80%", marginBottom: "20px" }} />
      </Stack>
      <Stack
        sx={{
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Inter",
            fontSize: "16px",
            fontWeight: "600",
            lineHeight: "22px",
            textAlign: "center",
            marginBottom: "10px"
          }}
        >
          Profile Picture
        </Typography>
        <Avatar
          src={ImgAvatar}
          sx={{
            width: "120px",
            height: "120px",
            marginBottom: "15px",
          }}
        />
        <Typography
          sx={{
            fontSize: md ? "20px" : "24px",
            fontFamily: "Montserrat",
            fontWeight: "600",
            marginBottom: "5px",
          }}
        >
          Nombre de usuario
        </Typography>
        <Typography
          sx={{
            fontSize: md ? "14px" : "16px",
            fontFamily: "Inter",
            color: "grey",
            marginBottom: "20px",
          }}
        >
          Estudiante
        </Typography>
      </Stack>
      <InputChangesProfile />
    </Box>
  );
}
