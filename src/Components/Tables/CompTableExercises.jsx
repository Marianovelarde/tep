import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import iconredirect from "../../assets/icons/iconRedirect.svg"
import CompCardGray from '../Cards/CompCardGray';
import { Link } from 'react-router-dom';
import { Stack, Typography} from '@mui/material';
import InputSearchExercises from './InputSearchExercises';
import{ useMediaQuery,useTheme }from '@mui/material';
import Pagination from '@mui/material/Pagination';


function CompTableExercises() {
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
    unidad:' Unit 1',
    name:"Unit 1: Hello world!",
    state: "En progreso"
  },
  {
    unidad:'Unit 2',
    name:"Unit 2: Look at that book",
    state: "En progreso"
  },
  {
    unidad:'Unit 3',
    name:"Unit 3: Let's eat",    
    state: "En progreso"
  },
  {
    unidad:'Unit 4',
    name:"Unit 4: My family and Friends",    
    state: "En progreso"
  },
  {
    unidad:'Unit 5',
    name:"Unit 5: Places and Directions",    
    state: "Pendiente"
  },
  {
    unidad:'Unit 6',
    name:"Unit 6: Work and Leisure",    
    state: "Pendiente"
  },
  {
    unidad:'Unit 7',
    name:"Unit 7: Shopping and fashion",    
    state: "Pendiente"
  },
]

  const theme = useTheme()
  const xs = useMediaQuery(theme.breakpoints.down('sm'))
  const md= useMediaQuery(theme.breakpoints.down('md'))
  const lg = useMediaQuery(theme.breakpoints.up('md'))



  return (
    <Stack sx={{display: 'flex',
      maxWidth: '95%' ,
      marginTop:'5%',
      ml:'3%'
    }} >

    <Stack sx={{
    
    }}>
      <CompCardGray sx={{
        height:'245px',
        width: xs ?'50%' : '100%'
      }}  />
        <Stack
        sx={{
          maxWidth:'1600px',
          m:'0px auto'
        
        }}
        >
      <Stack>
        <Typography sx={{
         fontSize:'1.5rem',
         margin:'40px ',
         color:'gray',
         fontWeight:'700'
        }}>Contenido</Typography>
      </Stack>

      
     <Stack >
      <InputSearchExercises/>
     </Stack>
    
    <TableContainer component={Paper} sx={{margin:'50px auto ' ,border:'1px solid lightgrey',width: '100%',boxShadow:'none'}} >
      <Table sx={{ minWidth: 320 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell align="center" sx={{fontWeight: 600,padding:'11px',  width: xs ? '40px' : md ? '' : "100px"}} > <Typography sx={{color:'#164773',fontSize:xs ? '14px' :'20px'}}>Ir al libro</Typography> </StyledTableCell>
            <StyledTableCell align="center" sx={{fontWeight: 600,padding:'11px',width: xs ? '10px' : md ? '' : "820px"}} ></StyledTableCell>
            <StyledTableCell align="center" sx={{fontWeight: 600,padding:'11px',width: xs ? '80px' : md ? '' : "220px"}} ><Typography sx={{color:'#164773',fontSize:xs ? '14px' :'20px'}}>Estado</Typography></StyledTableCell>
            <StyledTableCell align="center" sx={{fontWeight: 600,padding:'11px',width: xs ? '80px' : md ? '' : "220px"}} ><Typography sx={{color:'#164773',fontSize:xs ? '14px' :'20px'}}>Ver actividades</Typography></StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {arrayAxample.map((row,unidad) => (
            <StyledTableRow key={unidad}>
              <StyledTableCell align="center"sx={{borderRight: "1px solid lightgray", width: xs ? '30px' : '30px'}}>
                <img src={iconredirect} alt="redirect" style={{position: "relative", top: "5px"}}/>
              </StyledTableCell>
           
              <StyledTableCell align= {lg ? "left":'center'} sx={{ padding: xs ? '20px' : '5px 15px', width: xs ? '40px' : '100px' }} >
              <Typography sx={{ padding: '0px',fontSize:xs ? '14px': 'inherit' }}>
                    {lg ? row.name : `${row.unidad}`}
                  </Typography>
              </StyledTableCell>
             
           

              <StyledTableCell align="center"  sx={{borderLeft: "1px solid lightgray",padding: xs ? '5px' : '5px',
                  fontSize: xs ? '12px' : 'inherit', width: xs ? '40px' : '100px'}}>
                <Typography style={{backgroundColor: row.state === "En progreso" ? "#E0FAE8" : "#F0F2F5",
                 color: row.state === "En progreso" ? "#036B26" : "#344054",
                  borderRadius: "20px"  ,
                   textDecoration: "none",
                   padding: xs ? '2px 4px' : 'inherit',
                   fontSize: xs ? '12px' : 'inherit'
                   }}>
                  {row.state}
                  </Typography>
                </StyledTableCell>
                <StyledTableCell align="center" sx={{
                  borderLeft: "1px solid lightgray",
                  padding: xs ? '5px' : '11px',
                  fontSize: xs ? '12px' : 'inherit'
                }}>
                  <Link to="/homeTeacher/actividadesUnidad" style={{ textDecoration: "none" }}>
                    <Typography style={{
                      borderBottom: "1px solid #8988AA",
                      color: row.state === "En progreso" ? "#036B26" : "#D3D3D3",
                      padding: xs ? '2px 4px' : 'inherit',
                      fontSize: xs ? '12px' : 'inherit'
                    }}>Ir a actividades</Typography>
                </Link>
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>

    <Stack spacing={2} sx={{alignItems:'center'}} >  
      <Pagination count={10} variant="outlined" shape="rounded" />
    </Stack>
    </Stack>
                      </Stack>
      </Stack>
  );
}

export default CompTableExercises;
