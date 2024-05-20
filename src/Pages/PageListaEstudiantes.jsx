import React from 'react';
import { 
  Avatar, 
  Box, 
  Card, 
  CardContent, 
  Grid, 
  Typography, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  useMediaQuery, 
  useTheme 
} from '@mui/material';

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

  return (
    <Box sx={{ padding: '20px' }}>
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
        Estudiantes
      </Typography>
      {isMobile ? (
        <Grid container spacing={2}>
          {students.map((student) => (
            <Grid item xs={12} key={student.id}>
              <Card>
                <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar src={student.avatar} sx={{ width: 56, height: 56, mr: 2 }} />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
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
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar src={student.avatar} sx={{ width: 56, height: 56, mr: 2 }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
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
        </TableContainer>
      )}
    </Box>
  );
};

export default EstudiantesLista;
