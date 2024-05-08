import {
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

function createData(name, calories, fat, carbs) {
  return { name, calories, fat, carbs };
}

const rows = [
  createData(
    "Pre-Senior",
    "Pre-Senior Marzo",
    "Nombre del docente",
    "lunes 4 DE MARZO 2024 09:55 A.M. "
  ),
  createData(
    "Pre-Senior",
    "Pre-Senior Marzo",
    "Nombre del docente",
    "lunes 4 DE MARZO 2024 09:55 A.M. "
  ),
  createData(
    "Pre-Senior",
    "Pre-Senior Marzo",
    "Nombre del docente",
    "lunes 4 DE MARZO 2024 09:55 A.M. "
  ),
  createData(
    "Pre-Senior",
    "Pre-Senior Marzo",
    "Nombre del docente",
    "lunes 4 DE MARZO 2024 09:55 A.M. "
  ),
  createData(
    "Pre-Senior",
    "Pre-Senior Marzo",
    "Nombre del docente",
    "lunes 4 DE MARZO 2024 09:55 A.M. "
  ),
];

const titlulos = ["Asignatura", "Curso", "Docente", "Inicio"];

const CompCardTable = () => {
  return (
    <TableContainer
      component={Paper}
      sx={{ width: "58%", height: "300px", minWidth: "480px" }}
      variant="outlined"
    >
      <Table size="small">
        <TableHead sx={{ height: "60px" }}>
          <TableRow>
            {titlulos.map((titulo, index) => (
              <TableCell key={index} align="left">
                <Typography
                  sx={{ fontWeight: 600, fontSize: "18px" }}
                  color={"primary"}
                >
                  {titulo}
                </Typography>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow
              key={index}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell
                component="th"
                scope="row"
                sx={{ border: 0, height: "35px", width: "200px" }}
              >
                <Typography
                  sx={{ fontSize: "14px", fontWeight: 500 }}
                  color="primary"
                >
                  {row.name}
                </Typography>
              </TableCell>
              <TableCell align="left" sx={{ border: 0, width: "250px" }}>
                <Typography
                  sx={{ fontSize: "14px", fontWeight: 500 }}
                  color="primary"
                >
                  {row.calories}
                </Typography>
              </TableCell>
              <TableCell align="left" sx={{ border: 0, width: "220px" }}>
                <Typography
                  sx={{ fontSize: "14px", fontWeight: 500 }}
                  color="primary"
                >
                  {row.fat}
                </Typography>
              </TableCell>
              <TableCell align="left" sx={{ border: 0 }}>
                <Typography
                  sx={{ fontSize: "14px", fontWeight: 500 }}
                  color="primary"
                >
                  {row.carbs}
                </Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CompCardTable;
