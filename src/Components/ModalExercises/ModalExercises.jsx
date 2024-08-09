import React, { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  Button,
  IconButton,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Colors } from "../../utils/Colors";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import RefreshIcon from "@mui/icons-material/Refresh";
import NearMeIcon from "@mui/icons-material/NearMe";

const ModalExercises = ({ close, Content, exerciseTitle }) => {


  return (
    <Box
      sx={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        bgcolor: Colors.primary.main,
        border: "2px solid #000",
        boxShadow: 24,
        width: "54.5rem",
        p: "5px 20px 25px",
        pt: 2,
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1.5, position: "relative" }}
      >
        <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <IconButton sx={{ ml: 5 }}>
            <ArrowBackIcon sx={{ color: "white" }} />
            <Typography color="white" sx={{ mr: 1 }}>
              Previous Activity
            </Typography>
          </IconButton>
          <IconButton sx={{ ml: 3 }}>
            <Typography color="white" sx={{ mr: 1 }}>
              Next Activity
            </Typography>
            <ArrowForwardIcon sx={{ color: "white" }} />
          </IconButton>
        </Box>
        <IconButton  onClick={close}
          sx={{ position: "absolute", right: 16 }}
        >
          <CloseIcon sx={{ color: "white" }} />
        </IconButton>
      </Stack>

      <Stack sx={{ p: "20px", bgcolor: "background.paper" }}>
        <Box
          sx={{
            bgcolor: "#D9E8FF",
            width: "46.5rem",
            height: '2.5625rem',
            borderRadius: "20px",
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <Typography
            id="modal-title"
            variant="h6"
            component="h2"
            sx={{ color: "#164773", fontWeight: 700, ml: "1.5rem", fontSize: '1.25rem' }}
          >
            {exerciseTitle}
          </Typography>
        </Box>

        <Content />

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ position: "relative", mt: 3 }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              width: "100%",
            }}
          >
            <Button
              variant="contained"
              sx={{ mx: 2, height: "30px", bgcolor: "#07215B" }}
            >
              Show next answer
            </Button>
            <Button
              variant="contained"
              sx={{ mx: 2, height: "30px", bgcolor: "#07215B" }}
            >
              Show all answers
            </Button>
          </Box>
          <IconButton

            sx={{ position: "absolute", right: 0 }}
          >
            <Typography sx={{ color: Colors.primary.main, mr: 1 }}>
              Start again
            </Typography>
            <RefreshIcon sx={{ transform: "rotateY(-180deg)", mr: 1 }} />
          </IconButton>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ModalExercises;
