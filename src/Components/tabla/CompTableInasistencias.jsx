import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box, Typography } from '@mui/material';

const RegistroInasistencias = () => {
  const inasistencias = [
    { id: 1, estudiante: 'Estudiante 1', inasistencias: [0, 2, 1, 0, 3, 0, 0, 0, 1, 0] },
    { id: 2, estudiante: 'Estudiante 2', inasistencias: [1, 0, 0, 0, 0, 2, 0, 0, 0, 1] },
    // Más datos de ejemplo...
  ];

  return (
    <Box sx={{ padding: { xs: '20px', md: '40px' }, overflowX: 'auto' }}>
      <Typography
        sx={{
          textAlign: 'center',
          fontFamily: 'Montserrat',
          fontSize: { xs: '16px', md: '20px' },
          fontWeight: '700',
          lineHeight: '24px',
          color: '#1F2633',
          marginBottom: '20px'
        }}
      >
        Registro de Inasistencias
      </Typography>
      <TableContainer sx={{ maxWidth: '1000px', margin: '0 auto', padding: { xs: '10px', md: '20px' } }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center' }}>N°</TableCell>
              <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center' }}>Estudiante</TableCell>
              <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center' }}>Inasistencias acumuladas</TableCell>
              {inasistencias[0].inasistencias.map((_, index) => (
                <TableCell key={index} sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '10px', md: '16px' }, fontWeight: '600', textAlign: 'center', whiteSpace: 'nowrap' }}>{`12/02/2024`}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {inasistencias.map((row) => (
              <TableRow key={row.id}>
                <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center' }}>{row.id}</TableCell>
                <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center' }}>{row.estudiante}</TableCell>
                <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center' }}>{row.inasistencias.reduce((acc, cur) => acc + cur, 0)}</TableCell>
                {row.inasistencias.map((inasistencia, index) => (
                  <TableCell key={index} sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center' }}>{inasistencia}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default RegistroInasistencias;
