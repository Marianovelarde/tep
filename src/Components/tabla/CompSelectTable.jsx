import React, { useState } from 'react';
import { FormControl, InputLabel, MenuItem, Select, OutlinedInput } from '@mui/material';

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
    <div style={{ overflow: 'auto',  display: 'flex', justifyContent: 'center' }}>
      <div style={{ maxWidth: '90%', width: '100%', display: 'flex', justifyContent: 'space-between' }}>
      
        <div style={{ flex: 1, marginRight: '20px', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '20px', lineHeight: '48px', marginBottom: '5px', color: '#8b8f97' }}>Sede-jornada</h2>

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
        </div>

        {/* Segundo select: Asignatura */}
        <div style={{ flex: 1, marginRight: '20px', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '20px', lineHeight: '48px', marginBottom: '5px', color: '#8b8f97' }}>Asignatura</h2>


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
        </div>

        {/* Tercer select: Curso */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: '20px', lineHeight: '48px', marginBottom: '5px', color: '#8b8f97' }}>Curso</h2>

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
              {/* Agrega más opciones según sea necesario */}
            </Select>
          </FormControl>
        </div>
      </div>
    </div>
  );
}

export default CompSelectTable;
