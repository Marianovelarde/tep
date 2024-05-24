import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import iconredirect from "../../assets/icons/iconRedirect.svg"
import { Link } from 'react-router-dom';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.white,
    color: theme.palette.common.black,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.white,
  },
  '&:last-child td, &:last-child th': {
    // border: 0,
  },
}));

const arrayAxample = [
  {
    name:"unit 1: Hello world!",
    state: "En progreso"
  },
  {
    name:"unit 2: Look at that book",
    state: "En progreso"
  },
  {
    name:"unit 3: Let's eat",    
    state: "En progreso"
  },
  {
    name:"unit 4: My family and Friends",    
    state: "En progreso"
  },
  {
    name:"unit 5: Places and Directions",    
    state: "Sin iniciar"
  },
  {
    name:"unit 6: Work and Leisure",    
    state: "Sin iniciar"
  },
  {
    name:"unit 7: Shopping and fashion",    
    state: "Sin iniciar"
  },
]

function CompTableExercises() {
  return (
    <TableContainer component={Paper} sx={{margin:'150px auto '}} >
      <Table sx={{ minWidth: 720 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell align="center" sx={{fontWeight: 600}} width="100px">Ir al libro</StyledTableCell>
            <StyledTableCell align="center" sx={{fontWeight: 600}} >Unidad</StyledTableCell>
            <StyledTableCell align="center" sx={{fontWeight: 600}} width="150px">Estado</StyledTableCell>
            <StyledTableCell align="center" sx={{fontWeight: 600}} width="150px">Ver actividades</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {arrayAxample.map((row) => (
            <StyledTableRow key={row.name}>
              <StyledTableCell align="center" width="100px" sx={{borderRight: "1px solid lightgray"}}>
                <img src={iconredirect} alt="redirect" style={{position: "relative", top: "5px"}}/>
              </StyledTableCell>

              <StyledTableCell align="center">
                <a>{row.name}</a>
              </StyledTableCell>

              <StyledTableCell align="center" width="150px" sx={{borderLeft: "1px solid lightgray"}}>
                <a style={{backgroundColor: row.state === "En progreso" ? "#E0FAE8" : "#F0F2F5", color: row.state === "En progreso" ? "#036B26" : "#344054", borderRadius: "20px", paddingRight: "10px", paddingLeft: "10px", paddingTop: "3px", paddingBottom: "3px", textDecoration: "none"}}>
                  {row.state}
                </a>
              </StyledTableCell>
              
              <StyledTableCell align="center" width="150px" sx={{borderLeft: "1px solid lightgray"}}>
                <Link to="/homeTeacher/actividadesUnidad" style={{textDecoration: "none"}}>
                  <a style={{borderBottom: "1px solid #8988AA",color: "#8988AA"}}>Ir a actividades</a>
                </Link>
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default CompTableExercises;
