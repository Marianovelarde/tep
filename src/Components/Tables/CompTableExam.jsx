import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Typography } from "@mui/material";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.white,
    color: "#164773",
    fontWeight: 600,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.white,
  },
}));

const examenes = [
  {
    nombreExamen: "Examen de Historia",
    profesor: "Profesora Martínez",
    fechaRealizacion: "2024-05-10",
    respuestasCorrectas: 25,
    respuestasIncorrectas: 10,
    totalRespuestas: 35,
    calificacion: 71,
    estado: "Aprobado",
  },
  {
    nombreExamen: "Examen de Biología",
    profesor: "Profesor Pérez",
    fechaRealizacion: "2024-05-12",
    respuestasCorrectas: 28,
    respuestasIncorrectas: 7,
    totalRespuestas: 35,
    calificacion: 80,
    estado: "Aprobado",
  },
  {
    nombreExamen: "Examen de Literatura",
    profesor: "Profesora Gómez",
    fechaRealizacion: "2024-05-15",
    respuestasCorrectas: 32,
    respuestasIncorrectas: 3,
    totalRespuestas: 35,
    calificacion: 91,
    estado: "Aprobado",
  },
  {
    nombreExamen: "Examen de Química",
    profesor: "Profesor Rodríguez",
    fechaRealizacion: "2024-05-18",
    respuestasCorrectas: 20,
    respuestasIncorrectas: 15,
    totalRespuestas: 35,
    calificacion: 57,
    estado: "Reprobado",
  },
  {
    nombreExamen: "Examen de Matemáticas",
    profesor: "Profesor González",
    fechaRealizacion: "2024-05-08",
    respuestasCorrectas: 30,
    respuestasIncorrectas: 5,
    totalRespuestas: 35,
    calificacion: 85,
    estado: "Aprobado",
  },
];

function CompTableExam() {


  const CustomScrollbarTableContainer = styled(TableContainer)`
  ::-webkit-scrollbar {
    height: 12px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #C8C6C6;
    border-radius: 10px;
    max-width: 5x;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #164773;
    width:'25px'
  }

  ::-webkit-scrollbar-track {
    background: #e4e4f4;
  }

  ::-webkit-scrollbar-corner {
    background: transparent;
  }

  ::-webkit-scrollbar-button {
    display: none;
   
  }
`;

  return (
    <CustomScrollbarTableContainer component={Paper}  sx={{borderRadius:'12px',border:'1px solid lightgray',boxShadow:'none'}}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell
              align="center"
              sx={{ borderRight: "1px solid lightgray" }}
            >
              Nombre del examen
            </StyledTableCell>
            <StyledTableCell
              align="center"
              sx={{ borderRight: "1px solid lightgray" }}
            >
              Profesor
            </StyledTableCell>
            <StyledTableCell
              align="center"
              sx={{ borderRight: "1px solid lightgray" }}
            >
              Fecha de realización
            </StyledTableCell>
            <StyledTableCell
              align="center"
              sx={{ borderRight: "1px solid lightgray" }}
            >
              Respuestas correctas
            </StyledTableCell>
            <StyledTableCell
              align="center"
              sx={{ borderRight: "1px solid lightgray" }}
            >
              Respuestas incorrectas
            </StyledTableCell>
            <StyledTableCell
              align="center"
              sx={{ borderRight: "1px solid lightgray" }}
            >
              Total respuestas
            </StyledTableCell>
            <StyledTableCell
              align="center"
              sx={{ borderRight: "1px solid lightgray" }}
            >
              Calificación
            </StyledTableCell>
            <StyledTableCell align="center">Estado</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {examenes.map((exam) => (
            <StyledTableRow key={exam.nombreExamen}>
              <StyledTableCell
                align="center"
                sx={{ borderRight: "1px solid lightgray", padding: "30px" }}
              >
                {exam.nombreExamen}
              </StyledTableCell>
              <StyledTableCell
                align="center"
                sx={{ borderRight: "1px solid lightgray" }}
              >
                {exam.profesor}
              </StyledTableCell>
              <StyledTableCell
                align="center"
                sx={{ borderRight: "1px solid lightgray" }}
              >
                {exam.fechaRealizacion}
              </StyledTableCell>
              <StyledTableCell
                align="center"
                sx={{ borderRight: "1px solid lightgray" }}
              >
                {exam.respuestasCorrectas}
              </StyledTableCell>
              <StyledTableCell
                align="center"
                sx={{ borderRight: "1px solid lightgray" }}
              >
                {exam.respuestasIncorrectas}
              </StyledTableCell>
              <StyledTableCell
                align="center"
                sx={{ borderRight: "1px solid lightgray" }}
              >
                {exam.totalRespuestas}
              </StyledTableCell>
              <StyledTableCell
                align="center"
                sx={{ borderRight: "1px solid lightgray" }}
              >
                {exam.calificacion}
              </StyledTableCell>
              <StyledTableCell align="center">
                <Typography sx={{backgroundColor: exam.estado === "Aprobado" ? "#E0FAE8" : "#FFDDDD", color: exam.estado=== "Aprobado" ? "#036B26" : "#FF0000", borderRadius: "20px", paddingRight: "10px", paddingLeft: "10px", paddingTop: "3px", paddingBottom: "3px", fontSize: "12px"}}>{exam.estado}</Typography>
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </CustomScrollbarTableContainer>
  );
}

export default CompTableExam;
