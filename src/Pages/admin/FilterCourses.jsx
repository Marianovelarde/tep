import React, { useState, useMemo } from 'react';
import { 
  TextField, 
  Button, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';

const cursos = [
  { curso: "PRE-SENIOR MARZO", periodo: "2024", nivel: "A1", libro: "REAL WORD A1", docente: "NOMBRE DEL DOCENTE" },
  { curso: "PRE-JUNIOR ABRIL", periodo: "2024", nivel: "A2", libro: "REAL WORD A2", docente: "NOMBRE DEL DOCENTE" },
  { curso: "SENIOR 5 ABRIL", periodo: "2024", nivel: "A2", libro: "REAL WORD A2", docente: "NOMBRE DEL DOCENTE" },
  { curso: "PRE-SENIOR JUNIO", periodo: "2024", nivel: "B1", libro: "REAL WORD B1", docente: "NOMBRE DEL DOCENTE" },
  { curso: "PRE-JUNIOR JUNIO", periodo: "2024", nivel: "B2", libro: "REAL WORD B2", docente: "NOMBRE DEL DOCENTE" },
];

export default function CursoFilter() {
  const [filters, setFilters] = useState({
    periodo: '',
    nivel: '',
    libro: '',
    docente: '',
    buscar: '',
  });

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredCursos = useMemo(() => {
    return cursos.filter(curso => {
      return (
        (filters.periodo === '' || curso.periodo === filters.periodo) &&
        (filters.nivel === '' || curso.nivel === filters.nivel) &&
        (filters.libro === '' || curso.libro === filters.libro) &&
        (filters.docente === '' || curso.docente === filters.docente) &&
        (filters.buscar === '' || 
          Object.values(curso).some(val => 
            val.toLowerCase().includes(filters.buscar.toLowerCase())
          )
        )
      );
    });
  }, [filters]);

  const uniqueValues = (key) => 
    Array.from(new Set(cursos.map(curso => curso[key])));

  return (
    <div style={{ padding: '20px' }}>
      <h1>Cursos</h1>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <TextField
          label="Buscar curso"
          variant="outlined"
          value={filters.buscar}
          onChange={(e) => handleFilterChange('buscar', e.target.value)}
          style={{ width: '300px' }}
        />
        <Button variant="contained" color="primary">
          Crear nuevo curso
        </Button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '20px' }}>
        {['periodo', 'nivel', 'libro', 'docente'].map((filter) => (
          <FormControl key={filter} fullWidth>
            <InputLabel id={`${filter}-label`}>{filter.charAt(0).toUpperCase() + filter.slice(1)}</InputLabel>
            <Select
              labelId={`${filter}-label`}
              value={filters[filter]}
              label={filter.charAt(0).toUpperCase() + filter.slice(1)}
              onChange={(e) => handleFilterChange(filter, e.target.value)}
            >
              <MenuItem value="">Todos</MenuItem>
              {uniqueValues(filter).map((value) => (
                <MenuItem key={value} value={value}>
                  {value}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ))}
      </div>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Curso</TableCell>
              <TableCell>Periodo</TableCell>
              <TableCell>Nivel</TableCell>
              <TableCell>Libro</TableCell>
              <TableCell>Docente</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCursos.map((curso, index) => (
              <TableRow key={index}>
                <TableCell>{curso.curso}</TableCell>
                <TableCell>{curso.periodo}</TableCell>
                <TableCell>{curso.nivel}</TableCell>
                <TableCell>{curso.libro}</TableCell>
                <TableCell>{curso.docente}</TableCell>
                <TableCell>
                  <Button variant="outlined" color="primary">
                    Administrar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}