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
import { Colors } from "../../../utils/Colors";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import RefreshIcon from "@mui/icons-material/Refresh";
import NearMeIcon from "@mui/icons-material/NearMe";

const ModalExercises = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const namesExercises = [
    { id: 1, name: "Vocabulary exercises" },
    { id: 2, name: "Vocabulary exercises" },
    { id: 3, name: "Vocabulary exercises" },
    { id: 4, name: "Vocabulary exercises" },
  ];

  return (
    <Box
      sx={{
        width: "27px",
        height: "28px",
        minWidth: "27px",
        minHeight: "28px",
      }}
    >
      <Button
        sx={{
          bgcolor: Colors.primary.main,
          p: 0,
          borderRadius: "50%",
          minWidth: "100%",
          height: "100%",
        }}
        onClick={handleOpen}
      >
        <NearMeIcon
          sx={{
            color: "white",
            transform: "rotate(-100deg)",
            width: "100%",
            height: "13px",
          }}
        />
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: Colors.primary.main,
            border: "2px solid #000",
            boxShadow: 24,
            width: "90%",
            p: "5px 20px 25px",
            pt: 2,
            maxWidth: "1400px",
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
            <IconButton
              onClick={handleClose}
              sx={{ position: "absolute", right: 16 }}
            >
              <CloseIcon sx={{ color: "white" }} />
            </IconButton>
          </Stack>

          <Stack sx={{ p: "20px", bgcolor: "background.paper" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Stack
                sx={{
                  bgcolor: "#D9E8FF",
                  p: 1,
                  width: "95%",
                  borderRadius: "50px",
                }}
              >
                <Typography
                  id="modal-title"
                  variant="h6"
                  component="h2"
                  sx={{ color: "#164773", fontWeight: 700, ml: "25px" }}
                >
                  Titulo del ejercicio
                </Typography>
              </Stack>
            </Box>
            <Typography id="modal-description" sx={{ mt: 2 }}>
              Formal vs. Informal Address
            </Typography>
            {/* Aquí puedes agregar el contenido del ejercicio si lo necesitas */}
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
                  onClick={handleClose}
                  sx={{ mx: 2, height: "30px", bgcolor: "#07215B" }}
                >
                  Show next answer
                </Button>
                <Button
                  variant="contained"
                  onClick={handleClose}
                  sx={{ mx: 2, height: "30px", bgcolor: "#07215B" }}
                >
                  Show all answers
                </Button>
              </Box>
              <IconButton
                onClick={handleClose}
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
      </Modal>
    </Box>
  );
};

export default ModalExercises;