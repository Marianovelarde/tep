import React, { useState } from "react";
import {
  Box,
  Button,
  Divider,
  Grid,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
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
    <Box sx={{ padding: "20px", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography variant="h5">Vocabulary Exercise: Match Greetings with Times of Day</Typography>
        <Button variant="outlined">Calificable</Button>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography variant="body1">Límite de tiempo: 14/02/2024</Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Box sx={{ backgroundColor: "#fff", padding: "20px", borderRadius: "8px", mb: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="h6">Preguntas</Typography>
              <Button variant="contained">Agregar pregunta</Button>
            </Box>

            <Box sx={{ mt: 2, border: "1px solid #ddd", borderRadius: "8px", p: 2 }}>
              <Typography>1. Good evening - ( <strong>Morning</strong> / Evening )</Typography>
              <Typography>2. Hello, how are you? - ( <strong>Anytime</strong> / Night )</Typography>
              <Button variant="outlined" sx={{ mt: 2 }}>Editar</Button>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ backgroundColor: "#fff", padding: "20px", borderRadius: "8px" }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Editar actividad</Typography>
            <TextField
              fullWidth
              label="Nombre"
              variant="outlined"
              defaultValue="Vocabulary Exercise: Match Greetings with Times of Day"
              sx={{ mb: 2 }}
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
            />
            <Button variant="contained">Guardar cambios</Button>
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Estudiantes</Typography>
        <Box sx={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Nombre del estudiante</th>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Fecha de entrega</th>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Estado</th>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Evaluación</th>
                <th style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Samanta William</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>29/01/2024</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Por entregar</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Por revisar</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>
                  <Button variant="outlined">Revisar</Button>
                </td>
              </tr>
              <tr>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Tony Soap</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>29/01/2024</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Entregada</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>Por revisar</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>
                  <Button variant="outlined">Revisar</Button>
                </td>
              </tr>
              {/* Add more rows as needed */}
            </tbody>
          </table>
        </Box>
      </Box>
    </Box>
  );
};

export default DetailActivityPage;
