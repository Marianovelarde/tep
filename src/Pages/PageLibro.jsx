import { Box, Stack } from "@mui/material";
import Libro1 from "../Libro01/Unit-01/ModalExercises";
// import Page from "../Components/Libros/Libro-01/Unit-6/Page130";
import ArrowLeft from "../Icons/ArrowLeft";
import ArrowRight from "../Icons/ArrowRight";

export const PageLibro = ({ Page }) => {
  console.log("Esto llega", Page);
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

      <Box
        sx={{
          position: "absolute",
          left: 60,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        <ArrowLeft />
      </Box>
      {Page ? <Page /> : <div>Componente no encontrado</div>}

      <Box
        sx={{
          position: "absolute",
          right: 60,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        <ArrowRight />
      </Box>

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
