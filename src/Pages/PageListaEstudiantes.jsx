import React, { useState } from 'react';
import CompCardGray from '../Components/Cards/CompCardGray';
import { 
  Avatar, 
  Box, 
  Card, 
  CardContent, 
  Grid, 
  InputAdornment, 
  IconButton, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  TextField, 
  Typography, 
  useMediaQuery, 
  useTheme, 
  Pagination, 
  Stack,
 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

// Datos de ejemplo para los estudiantes
const students = [
  { id: 1, name: "Samantha William", level: "A1", course: "PRE-SENIOR MARZO", absences: 0, subject: "PRE-SENIOR", time: "30 minutos", avatar: "path_to_avatar_samantha" },
  { id: 2, name: "Tony Soap", level: "A1", course: "PRE-SENIOR MARZO", absences: 0, subject: "PRE-SENIOR", time: "30 minutos", avatar: "path_to_avatar_tony" },
  { id: 3, name: "Karen Hope", level: "A1", course: "PRE-SENIOR MARZO", absences: 0, subject: "PRE-SENIOR", time: "30 minutos", avatar: "path_to_avatar_karen" },
  { id: 4, name: "Jordan Nico", level: "A1", course: "PRE-SENIOR MARZO", absences: 0, subject: "PRE-SENIOR", time: "30 minutos", avatar: "path_to_avatar_jordan" },
  { id: 5, name: "Nadila Adja", level: "A1", course: "PRE-SENIOR MARZO", absences: 0, subject: "PRE-SENIOR", time: "30 minutos", avatar: "path_to_avatar_nadila" },
  { id: 6, name: "Johnny Ahmad", level: "A1", course: "PRE-SENIOR MARZO", absences: 0, subject: "PRE-SENIOR", time: "30 minutos", avatar: "path_to_avatar_johnny" }
];

const EstudiantesLista = () => {
  const theme = useTheme();
 
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  
  const xs = useMediaQuery(theme.breakpoints.down('sm'))
  const md= useMediaQuery(theme.breakpoints.down('md'))
  const lg = useMediaQuery(theme.breakpoints.up('md'))


  
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );




  return (
    <Stack sx={{alignContent:'center',margin:'0px auto',width:'90%'}}>
      <Stack>
        <CompCardGray sx={{
        height:'245px',
        width: md ?'50%' : '100%'
      }} />
      </Stack>
<Stack>

      
      <TextField
        variant="outlined"
        placeholder="Buscar nombre"
        value={searchQuery}
        onChange={handleSearchChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <IconButton>
                <SearchIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ m:'45px 0px 45px',width:xs ? '370px' : '270px',backgroundColor:'white' }}
        />
        </Stack>
        <Box sx={{ padding: '20px',boxShadow:5 ,borderRadius:'20px'}}>
      {xs ? (
        
        <Grid container spacing={2}   >
          {paginatedStudents.map((student) => (
            <Grid item xs={12} key={student.id}>
              <Card>
                <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar src={student.avatar} sx={{ width: 56, height: 56, mr: 2 }} />
                  <Box>
                    <Typography  sx={{fontSize:'14px',color:'#303972', fontWeight: 'bold' }}>
                      {student.name}
                    </Typography>
                    <Typography sx={{fontSize:'14px',color:'#303972',fontWeight:'bold'}} >Nivel: {student.level}</Typography>
                    <Typography sx={{fontSize:'14px',color:'#303972',fontWeight:'bold'}} >Curso: {student.course}</Typography>
                    <Typography  sx={{fontSize:'14px',color:'#303972',fontWeight:'bold'}} >Inasistencias: {student.absences}</Typography>
                    <Typography  sx={{fontSize:'14px',color:'#303972',fontWeight:'bold'}} >Asignatura: {student.subject}</Typography>
                    <Typography  sx={{fontSize:'14px',color:'#303972',fontWeight:'bold'}} >Tiempo de uso: {student.time}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
          <Grid item xs={12}>
            <Pagination
              count={Math.ceil(filteredStudents.length / itemsPerPage)}
              page={currentPage}
              onChange={handlePageChange}
              sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}
            />
          </Grid>
        </Grid>
        
      ) : (
        <TableContainer>
          <TableContainer>
  <Table>
    <TableHead>
      <TableRow>
        <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 700, textAlign: 'center', verticalAlign: 'middle' }}>
          Nombre del estudiante
        </TableCell>
        <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 700, textAlign: 'center', verticalAlign: 'middle' }}>
          Nivel
        </TableCell>
        <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 700, textAlign: 'center', verticalAlign: 'middle' }}>
          Curso
        </TableCell>
        <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 700, textAlign: 'center', verticalAlign: 'middle' }}>
          Inasistencias
        </TableCell>
        <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 700, textAlign: 'center', verticalAlign: 'middle' }}>
          Asignatura
        </TableCell>
        <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 700, textAlign: 'center', verticalAlign: 'middle' }}>
          Tiempo de uso
        </TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {paginatedStudents.map((student) => (
        <TableRow key={student.id}>
          <TableCell >
            <Box sx={{ display: 'flex',marginLeft:'10px' }}>
              <Avatar src={student.avatar} sx={{ width: 56, height: 56, mr: 4 }} />
              <Typography sx={{ fontSize: '14px', color: '#303972', fontWeight: 'bold', mt:'20px'  }}>
                {student.name}
              </Typography>
            </Box>
          </TableCell>
          <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }}>
            {student.level}
          </TableCell>
          <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }}>
            {student.course}
          </TableCell>
          <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }}>
            {student.absences}
          </TableCell>
          <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }}>
            {student.subject}
          </TableCell>
          <TableCell sx={{ fontSize: '14px', color: '#303972', fontWeight: 'bold', textAlign: 'center', verticalAlign: 'middle' }}>
            {student.time}
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>

          <Pagination
            count={Math.ceil(filteredStudents.length / itemsPerPage)}
            page={currentPage}
            onChange={handlePageChange}
            sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}
          />
        </TableContainer>
      )}
    </Box>
            </Stack>
  );
};

export default EstudiantesLista;
