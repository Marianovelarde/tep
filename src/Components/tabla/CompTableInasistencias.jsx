import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

const RegistroInasistencias = () => {
  const inasistencias = [
    { id: 1, estudiante: 'Estudiante 1', inasistencias: [0, 2, 1, 0, 3, 0, 0, 0, 1, 0] },
    { id: 2, estudiante: 'Estudiante 2', inasistencias: [1, 0, 0, 0, 0, 2, 0, 0, 0, 1] },
    // Más datos de ejemplo...
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', fontFamily: 'Montserrat', fontSize: '20px', fontWeight: '700', lineHeight: '48px', color: '#1F2633' }}>Registro de Inasistencias</h2>
      <TableContainer sx={{ maxWidth: '800px', margin: '0 auto', padding: '10px' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell style={{ color: '#164773', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: '600', textAlign: 'center' }}>N°</TableCell>
              <TableCell style={{ color: '#164773', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: '600', textAlign: 'center' }}>Estudiante</TableCell>
              <TableCell style={{ color: '#164773', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: '600', textAlign: 'center' }}>Inasistencias acumuladas</TableCell>
              {inasistencias[0].inasistencias.map((_, index) => (
                <TableCell key={index} style={{ color: '#164773', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: '600', textAlign: 'center' }}>{`12/02/2024`}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {inasistencias.map((row) => (
              <TableRow key={row.id}>
                <TableCell style={{ color: '#164773', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: '600', textAlign: 'center' }}>{row.id}</TableCell>
                <TableCell style={{ color: '#164773', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: '600', textAlign: 'center' }}>{row.estudiante}</TableCell>
                <TableCell style={{ color: '#164773', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: '600', textAlign: 'center' }}>{row.inasistencias.reduce((acc, cur) => acc + cur, 0)}</TableCell>
                {row.inasistencias.map((inasistencia, index) => (
                  <TableCell key={index} style={{ color: '#164773', fontFamily: 'Montserrat', fontSize: '16px', fontWeight: '600', textAlign: 'center' }}>{inasistencia}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default RegistroInasistencias;
