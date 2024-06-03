import React, { useState } from "react";
import {
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatListBulleted,
  FormatListNumbered,
  FormatAlignLeft,
  FormatAlignCenter,
  FormatAlignRight,
  InsertLink,
  InsertPhoto,
  Edit,
  Search,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  Card,
  Chip,
  IconButton,
  InputAdornment,
  Stack,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useMediaQuery } from '@mui/material';
import CompCardGray from '../Components/Cards/CompCardGray'

const DetailActivityPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [role, setRole] = useState("");

  const handleChange = (event) => {
    setRole(event.target.value);
  };

  return (
    <Box sx={{ padding: isMobile ? "10px" : "20px", backgroundColor: "#f5f5f5", minHeight: "100vh" ,maxWidth:'1800px',alignItems:'center',marginLeft:'3%'}}>
      <Stack>
        <CompCardGray/>
      </Stack>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, mt: 5 }}>
        <Typography
          variant="h5"
          sx={{
            fontFamily: "Montserrat",
            fontSize: "20px",
            color: "#242533",
            fontWeight: "bold",
          }}
        >
          Vocabulary Exercise: Match Greetings with Times of Day
        </Typography>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography
          variant="body1"
          sx={{
            fontFamily: "Montserrat",
            fontSize: "16px",
            color: "#164773"
          }}
        >
          Calificable / Límite de tiempo: 14/02/2024
        </Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Card sx={{ padding: "20px", borderRadius: "8px", mb: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "Montserrat",
                  fontSize: "20px",
                  color: "#164773",
                  fontWeight: "700"
                }}
              >
                Preguntas | Respuestas
              </Typography>
              
              <Button variant="contained" sx={{ borderRadius: "20px" }}>
                Agregar pregunta
              </Button>
            </Box>

            <Box sx={{ mt: 2, border: "1px solid #ddd", borderRadius: "8px", p: 2 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography
                  sx={{
                    fontFamily: "Montserrat",
                    fontSize: "16px",
                    color: "#606C80"
                  }}
                >
                  1. Good evening - ( <strong>Morning</strong> / Evening )
                </Typography>
                <IconButton><Edit /></IconButton>
              </Box>
              <Typography
                sx={{
                  fontFamily: "Montserrat",
                  fontSize: "16px",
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
          <Card sx={{ padding: "20px", borderRadius: "8px" }}>
            <Typography
              variant="h6"
              sx={{
                mb: 2,
                fontFamily: "Montserrat",
                fontSize: "20px",
                color: "#164773",
              }}
            >
              Editar actividad
            </Typography>

            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "Montserrat",
                  fontSize: "20px",
                  color: "#1F2633",
                }}
              >
                <span style={{ fontWeight: "bold" }}>Nombre:</span> Vocabulary Exercise: Match Greetings with Times of Day
              </Typography>
            </Box>

            <span style={{ fontWeight: "bold", color: "#1F2633" }}>Contenido:</span>
            <Box sx={{ display: "flex", flexDirection: "column", padding: "10px" }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <IconButton><FormatBold /></IconButton>
                <IconButton><FormatItalic /></IconButton>
                <IconButton><FormatUnderlined /></IconButton>
                <IconButton><FormatListBulleted /></IconButton>
                <IconButton><FormatListNumbered /></IconButton>
                <IconButton><FormatAlignLeft /></IconButton>
                <IconButton><FormatAlignCenter /></IconButton>
                <IconButton><FormatAlignRight /></IconButton>
                <IconButton><InsertLink /></IconButton>
                <IconButton><InsertPhoto /></IconButton>
              </Box>
              <TextField
                fullWidth
                multiline
                rows={4}
                color="grey"
                variant="outlined"
                defaultValue={`1. Good evening - ( Morning / Evening )\n2. Hello, how are you? - ( Anytime / Night )`}
                sx={{ mb: 2 }}
                InputLabelProps={{ style: { fontFamily: "Montserrat", fontSize: "16px" } }}
                InputProps={{ style: { fontFamily: "Montserrat", fontSize: "16px" } }}
              />
            </Box>
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button variant="contained">Guardar cambios</Button>
            </Box>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ display: "flex", gap: 2, padding: "10px",margin:'35px' }}>
        <TextField
          variant="outlined"
          placeholder="Buscar nombre"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Search />
              </InputAdornment>
            ),
            style: { fontFamily: "Montserrat", fontSize: "16px" }
          }}
          sx={{ width: "252px", height: "40px" ,backgroundColor:'white',marginRight:'35px'}}
        />
        <TextField
          variant="outlined"
          placeholder="Estado: Todos"
          InputProps={{ style: { fontFamily: "Montserrat", fontSize: "16px" } }}
          sx={{ width: "252px", height: "40px",backgroundColor:'white' }}
        />
      </Box>

      <Box sx={{ mt: 4 }}>
        <Typography
          variant="h6"
          sx={{
            mb: 2,
            fontFamily: "Montserrat",
            fontSize: "20px",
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
            <th style={{ borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "20px", color: "#164773", padding: "12px", textAlign: "left" }}>
              Nombre del estudiante
            </th>
            <th style={{ borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "20px", color: "#164773", padding: "12px", textAlign: "center" }}>
              Fecha de entrega
            </th>
            <th style={{ borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "20px", color: "#164773", padding: "12px", textAlign: "center" }}>
              Estado
            </th>
            <th style={{ borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "20px", color: "#164773", padding: "12px", textAlign: "center" }}>
              Evaluación
            </th>
            <th style={{ borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "20px", color: "#164773", padding: "12px", textAlign: "center" }}>
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "16px", color: "#303972", textAlign: "left", fontWeight: "700" }}>
              Samanta William
            </td>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "16px", color: "#303972", textAlign: "center", fontWeight: "600"  }}>
              29/01/2024
            </td>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "16px", color: "#164773", textAlign: "center" }}>
              <Chip label="Por entregar" sx={{ backgroundColor: "#FFECB3", color: "#FF9800", fontSize: "14px" }} />
            </td>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", color: "#606C80", textAlign: "center" , fontWeight:"500"}}>
              <Chip label="Por revisar" sx={{ backgroundColor: "#FFF9C4", color: "#FFEB3B" }} />
            </td>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "16px", color: "#303972", textAlign: "center", textDecoration: "underline", fontWeight:"700"}}>
             Revisar
            </td>
          </tr>
          <tr>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "16px", color: "#303972", textAlign: "left" , fontWeight: "700" }}>
              Tony Soap
            </td>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat", fontSize: "16px", color: "#303972", textAlign: "center" ,fontWeight: "600"  }}>
              29/01/2024
            </td>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat",  color: "#164773", textAlign: "center" , fontWeight:"500"  }}>
              <Chip label="Entregada" sx={{ backgroundColor: "#C8E6C9", color: "#4CAF50" ,fontWeight:"500" }} />
            </td>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat",  color: "#606C80", textAlign: "center", fontWeight:"500" }}>
              <Chip label="Por revisar" sx={{ backgroundColor: "#FFF9C4", color: "#FFEB3B" }} />
            </td>
            <td style={{ padding: "8px", borderBottom: "1px solid #ddd", fontFamily: "Montserrat",  color: "#303972", textAlign: "center", textDecoration: "underline", fontWeight:"700" }}>
             Revisar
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