import {
  Button,
  Divider,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Colors } from "../utils/Colors";
import logo from "../assets/imgLogin/LOGO.png";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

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
    <Stack display={"flex"} sx={{ flexDirection: "row" }}>
      <Stack
        width={"50%"}
        height={"100vh"}
        sx={{ backgroundColor: Colors.primary.main }}
      >
        {" "}
        <Stack sx={{ marginTop: "150px", marginLeft: "150px" }}>
          <img
            src={logo}
            alt="Logo TEP"
            style={{ width: "360px", height: "235px" }}
          />
        </Stack>
        <Stack
          maxWidth={"562px"}
          sx={{ marginLeft: "150px", marginTop: "50px" }}
        >
          <Typography
            variant="h2"
            sx={{
              color: Colors.primary.contrastText,
              fontWeight: 800,
              fontSize: "64px",
            }}
          >
            Bienvenido a Total Education Program
          </Typography>
        </Stack>
      </Stack>
      <Stack
        width={"50%"}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Stack sx={{ display: "flex", gap: "30px" }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 800, fontSize: "48px" }}
            color={"primary"}
          >
            Ingresa a tu cuenta
          </Typography>
          <TextField label="Correo" />
          <TextField label="Contraseña" type="password" />
          <Select
            displayEmpty
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            inputProps={{ "aria-label": "Without label" }}
            placeholder="Elegir rol"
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
      </Stack>
    </Stack>
  );
};

export default PageLogin;
