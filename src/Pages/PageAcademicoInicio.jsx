import React, { useState } from 'react';
import {
  Typography,
  Box,
  TextField,
  IconButton,
  InputAdornment,
  useTheme,
  useMediaQuery,
  Stack,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Autocomplete,
} from '@mui/material';
import CompCardGray from '../Components/Cards/CompCardGray';
import SearchIcon from '@mui/icons-material/Search';

const PageAcademicoInicio = () => {
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down('sm'));

  const [activeTab, setActiveTab] = useState('Próximas clases');

  const classes = [
    { asignatura: 'PRE-SENIOR', curso: 'PRE-SENIOR MARZO', docente: 'NOMBRE DEL DOCENTE', inicio: 'LUNES 4 DE MARZO 2024 09:55 a.m.' },
    { asignatura: 'PRE-JUNIOR', curso: 'PRE-JUNIOR ABRIL', docente: 'NOMBRE DEL DOCENTE', inicio: 'MARTES 3 DE ABRIL 2024 09:55 a.m.' },
    { asignatura: 'SENIOR', curso: 'SENIOR 5 ABRIL', docente: 'NOMBRE DEL DOCENTE', inicio: 'MARTES 24 DE ABRIL 2024 09:55 a.m.' },
    { asignatura: 'PRE-SENIOR', curso: 'PRE-SENIOR JUNIO', docente: 'NOMBRE DEL DOCENTE', inicio: 'MIÉRCOLES 5 DE JUNIO 2024 09:00 a.m.' },
    { asignatura: 'PRE-JUNIOR', curso: 'PRE-JUNIOR JUNIO', docente: 'NOMBRE DEL DOCENTE', inicio: 'LUNES 17 DE JUNIO 2024 09:00 a.m.' },
  ];

  const todos = [
    {option:1},
    {option:2},
    {option:3},
    {option:4},
    {option:5},

  ]
  return (
    <Box sx={{ fontFamily: 'Montserrat', mt: '20px',width:'1800px',marginLeft:'3%' }}>
      <Stack sx={{ mb: '50px' }}>
        <CompCardGray />
      </Stack>
      <Stack sx={{ margin: '30px 40px 0px 40px' }}>
        <Typography sx={{ fontSize: '28px', fontWeight: '700', color: 'gray' }}>Listado de cursos</Typography>
      </Stack>
      <Stack>
        <TextField
          variant="outlined"
          placeholder="Buscar nombre"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <IconButton>
                  <SearchIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ m: '45px 0px 45px 45px', width: xs ? '370px' : '270px', backgroundColor: 'white' }}
        />
      </Stack>
      <Stack  sx={{ display:'flex',flexDirection:'row',mb:'35px',justifyContent:'space-around'}}>
      <Autocomplete
  disablePortal
  id="combo-box-demo"
   options={todos}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} placeholder='Periodo: Todos' />}
/>
<Autocomplete
  disablePortal
 
  options={todos}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} placeholder="Programa: Todos" />}
/>
<Autocomplete
  disablePortal

  options={todos}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} placeholder="Asignatura: Todos" />}
/>
<Autocomplete
  disablePortal

  options={todos}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} placeholder="Estado: Pendiente,En progreso" />}
/>
      </Stack>

      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}> 
        </Box>
        {activeTab === 'Próximas clases' && (
          <TableContainer component={Paper} >
            <Table sx={{border:'1px solid lightgray'}}>
              <TableHead>
                <TableRow>
                  <TableCell>Asignatura</TableCell>
                  <TableCell>Curso</TableCell>
                  <TableCell>Docente</TableCell>
                  <TableCell>Inicio</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {classes.map((cls, index) => (
                  <TableRow key={index}>
                    <TableCell>{cls.asignatura}</TableCell>
                    <TableCell>{cls.curso}</TableCell>
                    <TableCell>{cls.docente}</TableCell>
                    <TableCell>{cls.inicio}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
        {activeTab === 'Clases anteriores' && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="text.secondary">
              No hay clases anteriores.
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default PageAcademicoInicio;
