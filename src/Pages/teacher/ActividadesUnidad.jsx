import React from 'react';
import {
  Box,
  Button,
  Checkbox,
  Container,
  IconButton,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useMediaQuery,
  ToggleButton,
  ToggleButtonGroup,
  Stack,
  Breadcrumbs
} from '@mui/material';
import {
  Add as AddIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  Edit as EditIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
  Sort as SortIcon,
  ViewModule as ViewModuleIcon,
  ViewList as ViewListIcon
} from '@mui/icons-material';
import { useTheme } from '@mui/material';
import { Link } from 'react-router-dom';
import CompCardGray from "../../Components/Cards/CompCardGray";
import { useState } from 'react';

const actividades = [
  { id: 1, nombre: 'Vocabulary Exercise: Match Greetings with Times of Day', seleccionado: true },
  { id: 2, nombre: 'Grammar Exercise: Formal vs. Informal Address', seleccionado: false },
  { id: 3, nombre: 'Introduce Yourself', seleccionado: false },
  { id: 4, nombre: 'Vocabulary Exercise: Match the Country with the Correct Adjective', seleccionado: false },
  { id: 5, nombre: 'Grammar Exercise: Fill in the Blanks with \'am\', \'is\', or \'are\'', seleccionado: false },
  { id: 6, nombre: 'Pronunciation Exercise: Stressed Syllables', seleccionado: false },
  { id: 7, nombre: 'Reading Activity: Comprehension Questions', seleccionado: false },
  { id: 8, nombre: 'Listening Exercise: Identify Nationalities', seleccionado: false },
  { id: 9, nombre: 'Choose the correct personal pronoun or possessive adjective to fill in the blanks.', seleccionado: false },
  { id: 10, nombre: 'Listen and repeat these greetings with the correct intonation: "Good morning!", "How are you?"', seleccionado: false },
  { id: 11, nombre: 'Speaking Activity: Role-Play', seleccionado: false }
];

const ActividadesDeUnidad = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [view, setView] = useState('list');

  const handleViewChange = (event, nextView) => {
    setView(nextView);
  };

  return (
    <Stack sx={{ padding: "40px", width:'90%',ml:'3%' }}>
      <Breadcrumbs aria-label="breadcrumb" sx={{paddingLeft: "100px"}}>
        <Link to="/" style={{ textDecoration: "none", color: "#929292", border: "none", fontSize: "13px" }}>
          Academico
        </Link>
        <Link to="/homeTeacher" style={{ textDecoration: "none", color: "#929292", border: "none", fontSize: "13px" }}>
          Inicio
        </Link>
        <Typography color="text.primary" sx={{ fontSize: "13px"}}>Informes</Typography>
      </Breadcrumbs>

      <Stack marginTop="20px">
        <CompCardGray />
      </Stack>

      <Box py={3}>
        <Typography variant="h4" color="#303972" fontFamily="Montserrat">Unit 1: Hello world!</Typography>
      </Box>

      <Box display="flex" flexDirection={isMobile ? 'column' : 'row'} alignItems="center" mb={3}>
        <TextField
          variant="outlined"
          placeholder="Buscar actividad"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#606C80' }} />
              </InputAdornment>
            ),
            style: { fontFamily: 'Montserrat', fontSize: '12px', color: '#606C80' }
          }}
          fullWidth={isMobile}
          sx={{ mb: isMobile ? 2 : 0 }}
        />
        <Box display="flex" justifyContent={isMobile ? 'center' : 'flex-start'} flexWrap="wrap" ml={isMobile ? 0 : 2} mt={isMobile ? 2 : 0}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              mr: 1,
              mb: 1,
              backgroundColor: '#164773',
              color: '#FFFFFF',
              fontFamily: 'Montserrat',
              fontSize: '12px',
              '&:hover': {
                backgroundColor: '#164773',
              }
            }}
          >
            Agregar recursos
          </Button>
          <IconButton sx={{ mr: 1, mb: 1, color: '#606C80' }}>
            <FilterListIcon />
          </IconButton>
          <IconButton sx={{ mr: 1, mb: 1, color: '#606C80' }}>
            <SortIcon />
          </IconButton>
          <IconButton sx={{ mb: 1, color: '#606C80' }}>
            <EditIcon />
          </IconButton>
        </Box>
      </Box>

      <Box mb={2} display="flex" justifyContent={isMobile ? 'center' : 'flex-end'} alignItems="center">
        <ToggleButtonGroup value={view} exclusive onChange={handleViewChange} aria-label="view change">
          <ToggleButton value="module" aria-label="module view" sx={{ color: '#606C80', textTransform: 'none' }}>
            <ViewModuleIcon />
            <Typography variant="body2" sx={{ fontFamily: 'Montserrat', fontSize: '12px', color: '#606C80', ml: 1 }}>Board View</Typography>
          </ToggleButton>
          <ToggleButton value="list" aria-label="list view" sx={{ color: '#606C80', textTransform: 'none' }}>
            <ViewListIcon />
            <Typography variant="body2" sx={{ fontFamily: 'Montserrat', fontSize: '12px', color: '#606C80', ml: 1 }}>List View</Typography>
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontFamily: 'Montserrat', fontSize: '16px', color: '#164773' }}>Ir a actividad</TableCell>
              <TableCell sx={{ fontFamily: 'Montserrat', fontSize: '16px', color: '#164773' }}>Actividades</TableCell>
              <TableCell sx={{ fontFamily: 'Montserrat', fontSize: '16px', fontWeight: 700, color: '#164773' }}>Seleccionar para editar</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {actividades.map((actividad) => (
              <TableRow key={actividad.id}>
                <TableCell><IconButton><ArrowForwardIcon sx={{ color: '#164773' }} /></IconButton></TableCell>
                <TableCell sx={{ fontFamily: 'Montserrat', fontSize: '16px', color: '#164773' }}>{actividad.nombre}</TableCell>
                <TableCell><Checkbox checked={actividad.seleccionado} sx={{ color: '#164773' }} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box display="flex" justifyContent="center" mt={3}>
        <IconButton>
          <ArrowBackIcon sx={{ color: '#164773' }} />
        </IconButton>
        {[1, 2, 3, '...', 12, 13, 14].map((page) => (
          <Button
            key={page}
            variant={page === 1 ? 'contained' : 'outlined'}
            sx={{
              mx: 0.5,
              fontFamily: 'Montserrat',
              fontSize: '12px',
              color: page === 1 ? '#FFFFFF' : '#606C80',
              backgroundColor: page === 1 ? '#164773' : '#FFFFFF',
              borderColor: '#164773',
              '&:hover': {
                backgroundColor: page === 1 ? '#164773' : '#F0F0F0',
              }
            }}
          >
            {page}
          </Button>
        ))}
        <IconButton>
          <ArrowForwardIcon sx={{ color: '#164773' }} />
        </IconButton>
      </Box>
    </Stack>
  );
};

export default ActividadesDeUnidad;
