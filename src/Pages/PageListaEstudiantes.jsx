import React, { useState } from 'react';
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
  Pagination 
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
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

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
    <Box sx={{ padding: '20px' }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#303972' }}>
        Estudiantes
      </Typography>
      <TextField
        variant="outlined"
        placeholder="Buscar nombre"
        value={searchQuery}
        onChange={handleSearchChange}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton>
                <SearchIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ mb: 2 }}
      />
      {isMobile ? (
        <Grid container spacing={2}>
          {paginatedStudents.map((student) => (
            <Grid item xs={12} key={student.id}>
              <Card>
                <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar src={student.avatar} sx={{ width: 56, height: 56, mr: 2 }} />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#303972' }}>
                      {student.name}
                    </Typography>
                    <Typography variant="body2">Nivel: {student.level}</Typography>
                    <Typography variant="body2">Curso: {student.course}</Typography>
                    <Typography variant="body2">Inasistencias: {student.absences}</Typography>
                    <Typography variant="body2">Asignatura: {student.subject}</Typography>
                    <Typography variant="body2">Tiempo de uso: {student.time}</Typography>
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
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nombre del estudiante</TableCell>
                <TableCell>Nivel</TableCell>
                <TableCell>Curso</TableCell>
                <TableCell>Inasistencias</TableCell>
                <TableCell>Asignatura</TableCell>
                <TableCell>Tiempo de uso</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar src={student.avatar} sx={{ width: 56, height: 56, mr: 2 }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#303972' }}>
                        {student.name}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{student.level}</TableCell>
                  <TableCell>{student.course}</TableCell>
                  <TableCell>{student.absences}</TableCell>
                  <TableCell>{student.subject}</TableCell>
                  <TableCell>{student.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination
            count={Math.ceil(filteredStudents.length / itemsPerPage)}
            page={currentPage}
            onChange={handlePageChange}
            sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}
          />
        </TableContainer>
      )}
    </Box>
  );
};

export default EstudiantesLista;
