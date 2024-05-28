import { Breadcrumbs, Stack, Typography, useMediaQuery ,Grid} from "@mui/material";
import { Link } from "react-router-dom";
import { useTheme } from "@mui/material";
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
    "Resultados consolidado de pensum",
    "Asignación académica docentes",
    "Estadísticas de matrículas",
    "Estudiantes cancelados por inasistencias",
    "Estudiantes matriculados"
  ];
  
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("xs"));
  const md = useMediaQuery(theme.breakpoints.down("md"));


  return (
    <Stack sx={{ padding: "40px" }}>
      <Breadcrumbs aria-label="breadcrumb" sx={{ paddingLeft: "100px" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#929292", border: "none", fontSize: "13px" }}>
          Academico
        </Link>
        <Link to="/homeTeacher" style={{ textDecoration: "none", color: "#929292", border: "none", fontSize: "13px" }}>
          Inicio
        </Link>
        <Typography color="text.primary" sx={{ fontSize: "13px" }}>Informes</Typography>
      </Breadcrumbs>

      <Stack marginTop="20px">
        <CompCardGray />
      </Stack>

      <Stack sx={{ marginTop: "20px", borderBottom: "1px solid lightgray", padding: "30px" }}>
        <Typography variant="h5" color="text.primary" sx={{ fontWeight: 700 }}>
          Gestión academica
        </Typography>
      </Stack>

      <Stack spacing={1} sx={{ width: xs ? '100%' : "800px", margin: "10px" }}>
        <Grid container rowSpacing={4} columnSpacing={3}>
          {array.map((text, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Typography sx={{ color: "#164773", fontSize: "17px", cursor: "pointer" }}>
                {text}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Stack>
        </Stack>
     
    
  );
};

export default PageAcademicManagement;
