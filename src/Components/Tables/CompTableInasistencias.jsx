import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box, styled } from '@mui/material';

const RegistroInasistencias = () => {
  const inasistencias = [
    { id: 1, estudiante: 'Estudiante 1', inasistencias: [0, 2, 1, 0, 3, 0, 0, 0, 1, 0] },
    { id: 2, estudiante: 'Estudiante 2', inasistencias: [1, 0, 0, 0, 0, 2, 0, 0, 0, 1] },
    // Más datos de ejemplo...
  ];

  const CustomScrollbarBox = styled(Box)`
    ::-webkit-scrollbar {
      height: 12px;
    }

    ::-webkit-scrollbar-thumb {
      background-color: #C8C6C6;
      border-radius: 10px;
      max-width: 5px;
    }

    ::-webkit-scrollbar-thumb:hover {
      background: #164773;
    }

    ::-webkit-scrollbar-track {
      background: #e4e4f4;
    }

    ::-webkit-scrollbar-corner {
      background: transparent;
    }

    ::-webkit-scrollbar-button {
      display: none;
    }

    overflow-x: auto;
  `;

  return (
    <TableContainer sx={{ minWidth: '100%', margin: '0 auto',pt:'15px',overflowX:'hidden',border:'1px solid lightgray',borderRadius:'10px' }}>
        <CustomScrollbarBox sx={{pb:'20px' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: 700, textAlign: 'center',borderRight:'1px solid lightgray' }}>N°</TableCell>
              <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: 700, textAlign: 'center',borderRight:'1px solid lightgray' }}>Estudiante</TableCell>
              <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: 700, textAlign: 'center',borderRight:'1px solid lightgray' }}>Inasistencias acumuladas</TableCell>
              {inasistencias[0].inasistencias.map((_, index) => (
                <TableCell key={index} sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '10px', md: '16px' }, fontWeight: 700, textAlign: 'center',borderRight:'1px solid lightgray'}}>{`12/02/2024`}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {inasistencias.map((row) => (
              <TableRow key={row.id}  >
                <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center',borderRight:'1px solid lightgray',borderBottom:'none' }}>{row.id}</TableCell>
                <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center',borderRight:'1px solid lightgray',borderBottom:'none' }}>{row.estudiante}</TableCell>
                <TableCell sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center',borderRight:'1px solid lightgray',borderBottom:'none' }}>{row.inasistencias.reduce((acc, cur) => acc + cur, 0)}</TableCell>
                {row.inasistencias.map((inasistencia, index) => (
                  <TableCell key={index} sx={{ color: '#164773', fontFamily: 'Montserrat', fontSize: { xs: '12px', md: '16px' }, fontWeight: '600', textAlign: 'center',borderRight:'1px solid lightgray',borderBottom:'none' }}>{inasistencia}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
    </CustomScrollbarBox>
      </TableContainer>
  );
};

export default RegistroInasistencias;
