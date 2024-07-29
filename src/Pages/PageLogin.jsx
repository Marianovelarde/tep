import { Stack, Box, Button, Typography } from "@mui/material";
import logo from "../assets/imgLogin/LOGO.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PageLogin() {
  const navigate = useNavigate();
  const [valor, setValor] = useState("");

  const handleLogin = () => {
    if (valor === "Docente") {
      navigate("/homeTeacher");
    } else if (valor === "Estudiante") {
      navigate("/homeStudent");
    }
  };

  return (
    <Stack
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        height: "100vh",
      }}
    >
      <Box
        sx={{
          backgroundColor: "#164773",
          color: "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: { xs: "20px", md: "0" },
          height: { md: "100vh" },
        }}
      >
        <Box
          sx={{
            width: { xs: "90%", md: "70%" },
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "center", md: "normal" },
            gap: { xs: "20px", md: "30px" },
            textAlign: { xs: "center", md: "left" },
            paddingTop: { xs: "60px", md: "0" },
          }}
        >
          <img
            src={logo}
            alt="logo"
            style={{ width: "100%", maxWidth: "250px" }}
          />
          <Typography
            sx={{ fontSize: "2.3rem", display: { xs: "none", md: "block" } }}
          >
            Bienvenido a<br /> Total Education
            <br /> Program
          </Typography>

          <Typography
            sx={{
              fontSize: "1.5rem",
              display: { xs: "block", md: "none" },
              textAlign: "left",
              marginTop: "20px",
            }}
          >
            Bienvenido a Total Education Program
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: { xs: "#164773", md: "#ffffff" },
          height: { xs: "auto", md: "100vh" },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: { xs: "20px", md: "0" },
        }}
      >
        <Box
          sx={{
            width: { xs: "100%", md: "60%" },
            margin: "0 auto",
          }}
        >
          <Box
            sx={{
              padding: { xs: "40px", md: "0px" },
              backgroundColor: { xs: "#fff", md: "none" },
              borderRadius: { xs: "20px", md: "0px" },
            }}
          >
            <Typography
              sx={{
                color: "#164773",
                fontWeight: "800",
                textAlign: "center",
                fontSize: { xs: "1.5rem", md: "1.8rem" },
                marginBottom: "30px",
              }}
            >
              Ingresa a tu cuenta
            </Typography>
            <form
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
            >
              <input
                type="text"
                placeholder="Correo electrónico"
                style={{
                  padding: "10px 20px",
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: "500",
                  fontSize: { xs: "0.9rem", md: "1rem" },
                }}
                className="outlineEditInput"
              />
              <input
                type="password"
                placeholder="Contraseña"
                style={{
                  padding: "10px 20px",
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: "500",
                  border: "1px solid #9E9E9E",
                  fontSize: { xs: "0.9rem", md: "1rem" },
                }}
                className="outlineEditInput"
              />
              <select
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                style={{
                  padding: "10px 20px",
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: "500",
                  fontSize: { xs: "0.9rem", md: "1rem" },
                }}
                className="outlineEditSelect"
              >
                <option value="" disabled>
                  Elegir rol
                </option>
                <option value="Docente">Docente</option>
                <option value="Estudiante">Estudiante</option>
              </select>
              <Button
                type="submit"
                sx={{
                  width: "100%",
                  backgroundColor: "#164773",
                  color: "#fff",
                  border: "none",
                  padding: "10px",
                  fontSize: { xs: "1rem", md: "1.1rem" },
                  fontWeight: 700,
                  fontFamily: "Montserrat, sans-serif",
                  cursor: "pointer",
                  borderRadius: "3px",
                  marginTop: "40px",
                  "&:hover": {
                    backgroundColor: "#0F3150",
                  },
                }}
              >
                Ingresar
              </Button>
            </form>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: "30px",
                gap: "20px",
                fontSize: ".8rem",
                fontWeight: "600",
              }}
            >
              <a
                href="#"
                style={{
                  color: "#164773",
                }}
              >
                ¿Olvidaste la contraseña?
              </a>

              <a href="#" style={{ color: "#164773" }}>
                ¿Necesitas ayuda para iniciar sesión?
              </a>
            </Box>
          </Box>
        </Box>
      </Box>
    </Stack>
  );
}
