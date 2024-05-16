import {
  Button,
  Divider,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Grid,
} from "@mui/material";
import { Colors } from "../utils/Colors";
import logo from "../assets/imgLogin/LOGO.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PageLogin = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    if (valor === 10) {
      navigate("/homeTeacher");
    } else if (valor === 20) {
      navigate("/homeStudent");
    }
  };

  const [valor, setValor] = useState("");

  return (
    <Grid container sx={{ height: '100vh' }}>
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          backgroundColor: Colors.primary.main,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px',
        }}
      >
        <img
          src={logo}
          alt="Logo TEP"
          style={{ width: '80%', maxWidth: '360px', height: 'auto', marginBottom: '20px' }}
        />
        <Typography
          variant="h2"
          sx={{
            color: Colors.primary.contrastText,
            fontWeight: 800,
            fontSize: { xs: '32px', md: '48px', lg: '64px' },
            textAlign: 'center',
          }}
        >
          Bienvenido a Total Education Program
        </Typography>
      </Grid>
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px',
        }}
      >
        <Stack spacing={3} sx={{ width: '100%', maxWidth: '400px' }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 800, fontSize: { xs: '24px', md: '32px', lg: '48px' }, textAlign: 'center' }}
            color={"primary"}
          >
            Ingresa a tu cuenta
          </Typography>
          <TextField label="Correo" fullWidth />
          <TextField label="Contraseña" type="password" fullWidth />
          <Select
            displayEmpty
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            inputProps={{ "aria-label": "Without label" }}
            placeholder="Elegir rol"
            fullWidth
          >
            <MenuItem value="">Elegir Rol</MenuItem>
            <Divider />
            <MenuItem value={10}>Docente</MenuItem>
            <Divider />
            <MenuItem value={20}>Estudiante</MenuItem>
          </Select>

          <Button sx={{ height: "56px" }} onClick={handleLogin}>
            <Typography sx={{ fontWeight: 700, fontSize: "30px" }}>
              Ingresar
            </Typography>
          </Button>
        </Stack>
      </Grid>
    </Grid>
  );
};

export default PageLogin;
