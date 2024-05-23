import React, { useState } from 'react';
import { FormControl, InputLabel, MenuItem, Select, OutlinedInput, Box, Typography } from '@mui/material';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const CompSelectTable = () => {
  const [selectedSedeJornada, setSelectedSedeJornada] = useState([]);
  const [selectedAsignatura, setSelectedAsignatura] = useState([]);
  const [selectedCurso, setSelectedCurso] = useState([]);

  const handleChangeSedeJornada = (event) => {
    setSelectedSedeJornada(event.target.value);
  };

  const handleChangeAsignatura = (event) => {
    setSelectedAsignatura(event.target.value);
  };

  const handleChangeCurso = (event) => {
    setSelectedCurso(event.target.value);
  };

  return (
    <Box sx={{ overflow: 'auto', display: 'flex', justifyContent: 'center', px: { xs: 2, md: 0 } ,maxWidth:'1620px'}}>
      <Box sx={{ width: '100%', maxWidth: '90%', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between',margin:'0px auto' }}>
        
        <Box sx={{ flex: 1, mb: { xs: 2, md: 0 }, mr: { md: 2 }, display: 'flex', flexDirection: 'column' }}>
          <Typography sx={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '20px', lineHeight: '48px', mb: 1, color: '#8b8f97' }}>
            Sede-jornada
          </Typography>
          <FormControl>
            <InputLabel id="sede-jornada-label">Elegir</InputLabel>
            <Select
              labelId="sede-jornada-label"
              id="sede-jornada-select"
              MenuProps={MenuProps}
              multiple
              value={selectedSedeJornada}
              onChange={handleChangeSedeJornada}
              input={<OutlinedInput />}
              renderValue={(selected) => selected.join(', ')}
            >
              <MenuItem value="Sede 1 - Jornada 1">Sede 1 - Jornada 1</MenuItem>
              <MenuItem value="Sede 2 - Jornada 2">Sede 2 - Jornada 2</MenuItem>
              {/* Agrega más opciones según sea necesario */}
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ flex: 1, mb: { xs: 2, md: 0 }, mr: { md: 2 }, display: 'flex', flexDirection: 'column' }}>
          <Typography sx={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '20px', lineHeight: '48px', mb: 1, color: '#8b8f97' }}>
            Asignatura
          </Typography>
          <FormControl>
            <InputLabel id="asignatura-label">Elegir</InputLabel>
            <Select
              labelId="asignatura-label"
              id="asignatura-select"
              MenuProps={MenuProps}
              multiple
              value={selectedAsignatura}
              onChange={handleChangeAsignatura}
              input={<OutlinedInput />}
              renderValue={(selected) => selected.join(', ')}
            >
              <MenuItem value="Asignatura 1">Asignatura 1</MenuItem>
              <MenuItem value="Asignatura 2">Asignatura 2</MenuItem>
              {/* Agrega más opciones según sea necesario */}
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography sx={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '20px', lineHeight: '48px', mb: 1, color: '#8b8f97' }}>
            Curso
          </Typography>
          <FormControl>
            <InputLabel id="curso-label">Elegir</InputLabel>
            <Select
              labelId="curso-label"
              id="curso-select"
              MenuProps={MenuProps}
              multiple
              value={selectedCurso}
              onChange={handleChangeCurso}
              input={<OutlinedInput />}
              renderValue={(selected) => selected.join(', ')}
            >
              <MenuItem value="Curso 1">Curso 1</MenuItem>
              <MenuItem value="Curso 2">Curso 2</MenuItem>
             
            </Select>
          </FormControl>
        </Box>
      </Box>
    </Box>
  );
}

export default CompSelectTable;
