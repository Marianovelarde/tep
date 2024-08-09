//===========================================
// Importaciones de React y Redux
//===========================================
import React from 'react'
//===========================================
// Importaciones de MUI
//===========================================
import {
  Box,
  Button,
  Paper,
  Stack,
  TableBody,
  TableContainer,
  Typography,
  styled,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from '@emotion/react';
//===========================================
// Importaciones de componentes
//===========================================
import CompProgressActivities from "../Progress/CompProgressActivities";

//===========================================
// Componente principal
//===========================================
const CompCardActivitiesStudent = ({ state, date, value, finish = false }) => {
  //===========================================
  // Constantes para breakpoints
  //===========================================
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  //===========================================
  // Estilo personalizado para el botón
  //===========================================
  const StyledButton = styled(Button)(() => ({
    color: "#000",
    backgroundColor: "#2EA4FE",
    maxWidth: "200px",
    "&:hover": {
      backgroundColor: "#4da3ff",
    },
  }));

  return (
    <Box sx={{ width: '100%' }}>
      {!isDesktop ? (
        <Stack
          sx={{
            width: "100%",
            borderRadius: "8px",
            padding: "15px",
            backgroundColor: "#fff",
            height: '180px',
          }}
        >
          <Stack
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid lightgray",
              paddingBottom: "15px",
            }}
          >
            <Typography>Unit 1</Typography>
            <Typography
              sx={{
                color: state === "En progreso" || state === "Terminada"
                  ? "#036B26"
                  : "#344054",
                backgroundColor: state === "En progreso" || state === "Terminada"
                  ? "#E0FAE8"
                  : "#F0F2F5",
                borderRadius: "20px",
                padding: "3px 10px",
                fontSize: "13px",
              }}
            >
              {state}
            </Typography>
          </Stack>

          <CompProgressActivities value={value} />

          <Stack
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "15px",
            }}
          >
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "12px", sm: "14px", md: "16px" },
                fontWeight: 500,
                width: "70%",
              }}
            >
              Vocabulary Exercise: Match greetings with Times of Day
            </Typography>

            <Stack
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#303972",
              }}
            >
              <Typography sx={{ fontSize: "16px", textAlign: "center" }}>
                Fecha {!finish && "limite"}
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  color: !finish ? "#FF462D" : "#475367",
                }}
              >
                {date}
              </Typography>
            </Stack>
          </Stack>

          {!finish && (
            <Stack
              sx={{
                paddingTop: "10px",
                display: "flex",
                alignItems: "start",
                justifyContent: "center",
              }}
            >
              <StyledButton>IR A LA TAREA</StyledButton>
            </Stack>
          )}
        </Stack>
      ) : (
        <TableContainer
          variant={Paper}
          sx={{
            width: "100%",
            borderRadius: "8px",
            padding: "15px",
            backgroundColor: "#fff",
          }}
        >
          <TableBody
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "start",
            }}
          >
            <Stack
              sx={{
                borderBottom: "1px solid lightgray",
                borderRight: "1px solid lightgray",
                padding: "10px",
                width: !finish ? "50%" : "60%",
              }}
            >
              <Typography>Unit 1</Typography>
            </Stack>

            <Stack
              sx={{
                borderBottom: "1px solid lightgray",
                borderRight: "1px solid lightgray",
                padding: "10px",
                width: !finish ? "15%" : "20%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#303972",
              }}
            >
              <Typography>Estado</Typography>
            </Stack>

            <Stack
              sx={{
                borderBottom: "1px solid lightgray",
                borderRight: !finish && "1px solid lightgray",
                padding: "10px",
                width: !finish ? "15%" : "20%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#303972",
              }}
            >
              <Typography>Fecha {!finish && "limite"}</Typography>
            </Stack>

            {!finish && (
              <Stack
                sx={{
                  borderBottom: "1px solid lightgray",
                  paddingBottom: "45px",
                  width: "20%",
                }}
              />
            )}
          </TableBody>

          <TableBody
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "start",
            }}
          >
            <Stack
              sx={{
                padding: "10px",
                paddingTop: "15px",
                borderRight: "1px solid lightgray",
                width: !finish ? "50%" : "60%",
                height: "75px",
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontSize: "12px", fontWeight: 500 }}
              >
                Vocabulary Exercise: Match greetings with Times of Day
              </Typography>

              <CompProgressActivities value={value} />
            </Stack>

            <Stack
              sx={{
                borderRight: "1px solid lightgray",
                padding: "10px",
                width: !finish ? "15%" : "20%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#303972",
                height: "80px",
              }}
            >
              <Typography
                sx={{
                  color: state === "En progreso" || state === "Terminada"
                    ? "#036B26"
                    : "#344054",
                  backgroundColor: state === "En progreso" || state === "Terminada"
                    ? "#E0FAE8"
                    : "#F0F2F5",
                  borderRadius: "20px",
                  padding: "3px 10px",
                  fontSize: "13px",
                }}
              >
                {state}
              </Typography>
            </Stack>

            <Stack
              sx={{
                borderRight: !finish && "1px solid lightgray",
                padding: "10px",
                width: !finish ? "15%" : "20%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#303972",
                height: "80px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "14px",
                  color: !finish ? "#FF462D" : "#475367",
                }}
              >
                {date}
              </Typography>
            </Stack>

            {!finish && (
              <Stack
                sx={{
                  paddingTop: "10px",
                  width: "20%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <StyledButton>IR A LA TAREA</StyledButton>
              </Stack>
            )}
          </TableBody>
        </TableContainer>
      )}
    </Box>
  );
};

export default CompCardActivitiesStudent;
