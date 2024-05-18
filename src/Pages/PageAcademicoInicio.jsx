import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Box, Avatar, Container, Card, CardContent,
  CardMedia, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';

const PageAcademicoInicio = () => {
  const [activeTab, setActiveTab] = useState('Próximas clases');

  const classes = [
    { asignatura: 'PRE-SENIOR', curso: 'PRE-SENIOR MARZO', docente: 'NOMBRE DEL DOCENTE', inicio: 'LUNES 4 DE MARZO 2024 09:55 a.m.' },
    { asignatura: 'PRE-JUNIOR', curso: 'PRE-JUNIOR ABRIL', docente: 'NOMBRE DEL DOCENTE', inicio: 'MARTES 3 DE ABRIL 2024 09:55 a.m.' },
    { asignatura: 'SENIOR', curso: 'SENIOR 5 ABRIL', docente: 'NOMBRE DEL DOCENTE', inicio: 'MARTES 24 DE ABRIL 2024 09:55 a.m.' },
    { asignatura: 'PRE-SENIOR', curso: 'PRE-SENIOR JUNIO', docente: 'NOMBRE DEL DOCENTE', inicio: 'MIÉRCOLES 5 DE JUNIO 2024 09:00 a.m.' },
    { asignatura: 'PRE-JUNIOR', curso: 'PRE-JUNIOR JUNIO', docente: 'NOMBRE DEL DOCENTE', inicio: 'LUNES 17 DE JUNIO 2024 09:00 a.m.' },
  ];

  return (
    <Box sx={{ fontFamily: 'Montserrat' }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" aria-label="menu" sx={{ display: { xs: 'block', md: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Hello, <strong>Teacher!</strong>
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <SearchIcon sx={{ marginRight: 2 }} />
            <NotificationsIcon sx={{ marginRight: 2 }} />
            <Avatar alt="Profile Picture" src="/path/to/profile-pic.jpg" />
          </Box>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg">
        <Box sx={{ marginTop: 4 }}>
          <Card sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, marginBottom: 4 }}>
            <CardMedia
              component="img"
              sx={{ width: { xs: '100%', md: 150 } }}
              image="/path/to/teacher-image.jpg"
              alt="Teacher"
            />
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flex: '1 0 auto' }}>
                <Typography component="div" variant="h5">
                  PRE-JUNIOR
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" component="div">
                  PROFESOR: <br />
                  INICIA: <br />
                  DURACIÓN:
                </Typography>
              </CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', pl: 1, pb: 1 }}>
                <Button variant="contained" color="warning">INICIAR CLASE</Button>
              </Box>
            </Box>
          </Card>
          <Box>
            <Box sx={{ display: 'flex', borderBottom: 1, borderColor: 'divider', mb: 2 }}>
              <Button
                onClick={() => setActiveTab('Próximas clases')}
                sx={{
                  fontFamily: 'Montserrat',
                  color: activeTab === 'Próximas clases' ? '#164773' : '#8b8f97',
                  backgroundColor: 'transparent',
                  fontSize: '16px',
                  fontWeight: 700,
                  textTransform: 'none',
                  borderBottom: activeTab === 'Próximas clases' ? '2px solid #164773' : 'none',
                  '&:hover': { backgroundColor: 'transparent' }
                }}
              >
                Próximas clases
              </Button>
              <Button
                onClick={() => setActiveTab('Clases anteriores')}
                sx={{
                  fontFamily: 'Montserrat',
                  color: activeTab === 'Clases anteriores' ? '#164773' : '#8b8f97',
                  backgroundColor: 'transparent',
                  fontSize: '16px',
                  fontWeight: 700,
                  textTransform: 'none',
                  borderBottom: activeTab === 'Clases anteriores' ? '2px solid #164773' : 'none',
                  '&:hover': { backgroundColor: 'transparent' }
                }}
              >
                Clases anteriores
              </Button>
            </Box>
            {activeTab === 'Próximas clases' && (
              <TableContainer component={Paper}>
                <Table>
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
                <Typography variant="h6" color="text.secondary">No hay clases anteriores.</Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default PageAcademicoInicio;
