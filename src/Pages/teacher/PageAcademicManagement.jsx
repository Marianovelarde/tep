import { Breadcrumbs, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import CompCardGray from "../../Components/Cards/CompCardGray";

const PageAcademicManagement = () => {
  const array = [
    "Diseño Curricular",
    "Estudiantes nuevos en la institución",
    "Históricos inasistencias",
    "Seguimientos egresados",
    "Estudiantes por cursos",
    "Histórico de notas",
    "Listado de cursos",
    "Resultados consolidado de pensun",
    "Asignación académica docentes",
    "Estadísticas de matrículas",
    "Estudiantes cancelados por inasistencias",
    "Estudiantes matriculados"
  ];

  // Dividir el array en dos columnas
  const midIndex = Math.ceil(array.length / 2);
  const firstColumn = array.slice(0, midIndex);
  const secondColumn = array.slice(midIndex);

  return (
    <Stack sx={{ padding: "40px" }}>
      <Breadcrumbs aria-label="breadcrumb" sx={{position: "relative", left: "100px"}}>
  <Link to="/" style={{ textDecoration: "none", color: "#929292", border: "none", fontSize: "13px" }}>
      Academico
  </Link>
  <Link to="/homeTeacher" style={{ textDecoration: "none", color: "#929292", border: "none", fontSize: "13px" }}>
    Inicio
  </Link>
  <Typography color="text.primary" sx={{ fontSize: "13px"}}>Informes</Typography>
</Breadcrumbs>


      <Stack marginTop="20px">
        <CompCardGray/>
      </Stack>

      <Stack sx={{ marginTop: "20px", borderBottom: "1px solid lightgray", padding: "30px" }}>
        <Typography variant="h5" color="text.primary" sx={{ fontWeight: 700 }}>
          Gestión academica
        </Typography>
      </Stack>

      <Stack direction="row" spacing={20} padding="30px" paddingBottom="5px">
        <Stack sx={{display: "flex", flexDirection: "column", gap: "30px"}}>
          {firstColumn.map((text, index) => (
            <Typography key={index} variant="p" sx={{color: "#164773", fontSize: "14px", cursor:"pointer"}}>
              {text}
            </Typography>
          ))}
        </Stack>
        <Stack sx={{display: "flex", flexDirection: "column", gap: "30px"}}>
          {secondColumn.map((text, index) => (
            <Typography key={index} variant="p" sx={{color: "#164773", fontSize: "14px", cursor:"pointer"}}>
              {text}
            </Typography>
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PageAcademicManagement;
