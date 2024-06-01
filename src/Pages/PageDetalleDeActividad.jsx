import React, { useState } from "react";
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  useMediaQuery,
  Card,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

const DetailActivityPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [role, setRole] = useState("");

  const handleChange = (event) => {
    setRole(event.target.value);
  };

  return (
    <Box sx={{ padding: isMobile ? "10px" : "20px", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography
          variant="h5"
          sx={{
            fontFamily: "Montserrat",
            fontSize: "16px",
            color: "#164773",
            fontWeight: "700"
          }}
        >
          Vocabulary Exercise: Match Greetings with Times of Day
        </Typography>
        <Button variant="outlined">Calificable</Button>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography
          variant="body1"
          sx={{
            fontFamily: "Montserrat",
            fontSize: "12px",
            color: "#606C80"
          }}
        >
          Límite de tiempo: 14/02/2024
        </Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Card sx={{  padding: "20px", borderRadius: "8px", mb: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "Montserrat",
                  fontSize: "16px",
                  color: "#164773",
                  fontWeight: "700"
                }}
              >
                Preguntas
              </Typography>
              <Button variant="contained">Agregar pregunta</Button>
            </Box>

            <Box sx={{ mt: 2, border: "1px solid #ddd", borderRadius: "8px", p: 2 }}>
              <Typography
                sx={{
                  fontFamily: "Montserrat",
                  fontSize: "12px",
                  color: "#606C80"
                }}
              >
                1. Good evening - ( <strong>Morning</strong> / Evening )
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Montserrat",
                  fontSize: "12px",
                  color: "#606C80"
                }}
              >
                2. Hello, how are you? - ( <strong>Anytime</strong> / Night )
              </Typography>
              <Button variant="outlined" sx={{ mt: 2 }}>Editar</Button>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card sx={{  padding: "20px", borderRadius: "8px" }}>
            <Typography
              variant="h6"
              sx={{
                mb: 2,
                fontFamily: "Montserrat",
                fontSize: "16px",
                color: "#164773",
                fontWeight: "700"
              }}
            >
              Editar actividad
            </Typography>
            <TextField
              fullWidth
              label="Nombre"
              variant="outlined"
              defaultValue="Vocabulary Exercise: Match Greetings with Times of Day"
              sx={{ mb: 2 }}
              InputLabelProps={{ style: { fontFamily: "Montserrat", fontSize: "12px" } }}
              InputProps={{ style: { fontFamily: "Montserrat", fontSize: "12px" } }}
            />
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Contenido"
              variant="outlined"
              defaultValue={`1. Good evening - ( Morning / Evening )
2. Hello, how are you? - ( Anytime / Night )`}
              sx={{ mb: 2 }}
              InputLabelProps={{ style: { fontFamily: "Montserrat", fontSize: "12px" } }}
              InputProps={{ style: { fontFamily: "Montserrat", fontSize: "12px" } }}
            />
            <Button variant="contained">Guardar cambios</Button>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography
          variant="h6"
          sx={{
            mb: 2,
            fontFamily: "Montserrat",
            fontSize: "16px",
            color: "#164773",
            fontWeight: "700"
          }}
        >
          Estudiantes
        </Typography>
        <Box sx={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Nombre del estudiante</th>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Fecha de entrega</th>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Estado</th>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Evaluación</th>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Samanta William</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>29/01/2024</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Por entregar</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Por revisar</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>
                  <Button variant="outlined">Revisar</Button>
                </td>
              </tr>
              <tr>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Tony Soap</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>29/01/2024</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Entregada</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>Por revisar</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "12px", color: "#606C80" }}>
                  <Button variant="outlined">Revisar</Button>
                </td>
              </tr>
            </tbody>
          </table>
        </Box>
      </Box>
    </Box>
  );
};

export default DetailActivityPage;