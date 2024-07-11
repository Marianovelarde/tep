import { Box, Stack } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import ArrowLeft from "../Icons/ArrowLeft";
import ArrowRight from "../Icons/ArrowRight";

// Objeto que contiene el número máximo de páginas por unidad
const maxPagesPerUnit = {
  unit1: 10,
  unit2: 10,
  unit3: 10,
  unit4: 17,
  unit5: 10,
  unit6: 10,
};

export const PageLibro = ({ Page }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Función para manejar el click en la flecha izquierda
  const handleLeftArrowClick = () => {
    const currentPathParts = location.pathname.split("/");
    const currentPage = parseInt(currentPathParts.pop().replace("page", ""));
    const previousPage = currentPage - 1;

    if (previousPage > 0) {
      navigate(`${currentPathParts.join("/")}/page${previousPage}`);
    }
  };

  // Función para manejar el click en la flecha derecha
  const handleRightArrowClick = () => {
    const currentPathParts = location.pathname.split("/");
    const currentPage = parseInt(currentPathParts.pop().replace("page", ""));
    const nextPage = currentPage + 1;

    navigate(`${currentPathParts.join("/")}/page${nextPage}`);
  };

  const currentPage = parseInt(
    location.pathname.split("/").pop().replace("page", "")
  );

  // Obtener la unidad actual de la ruta
  const currentUnit = location.pathname.split("/")[2];
  const maxPage = maxPagesPerUnit[currentUnit];

  return (
    <Stack
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <Box
        sx={{
          padding: "25px 0",
          width: "100%",
          borderBottom: "1px solid #CCC",
          marginBottom: "30px",
        }}
      >
        <Box sx={{ width: "90%", margin: "0 auto" }}>Header</Box>
      </Box>

      {currentPage > 1 && (
        <Box
          sx={{
            position: "absolute",
            left: 60,
            top: "50%",
            transform: "translateY(-50%)",
            cursor: "pointer",
          }}
          onClick={handleLeftArrowClick}
        >
          <ArrowLeft />
        </Box>
      )}

      {Page ? <Page /> : <div>Componente no encontrado</div>}

      {currentPage < maxPage && (
        <Box
          sx={{
            position: "absolute",
            right: 60,
            top: "50%",
            transform: "translateY(-50%)",
            cursor: "pointer",
          }}
          onClick={handleRightArrowClick}
        >
          <ArrowRight />
        </Box>
      )}

      <Box
        sx={{
          padding: "25px 0",
          width: "100%",
          borderTop: "1px solid #CCC",
          marginTop: "30px",
        }}
      >
        <Box sx={{ width: "90%", margin: "0 auto" }}>Footer</Box>
      </Box>
    </Stack>
  );
};
