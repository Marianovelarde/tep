import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
<<<<<<<< HEAD:src/Pages/PageEvaluaciones.jsx
import CompSelectTable from '../Components/tabla/CompSelectTable';
import DataTable from '../Components/tabla/CompTablaEstudiantes';
import RegistroInasistencias from '../Components/tabla/CompTableInasistencias';
========
import CompSelectTable from '../components/Tables/CompSelectTable';
import DataTable from '../components/Tables/CompTablaEstudiantes';
import RegistroInasistencias from '../components/Tables/CompTableInasistencias';
>>>>>>>> origin/development-guido:src/Pages/PantallaEvaluaciones.jsx
import { useState } from 'react';
import { Container, Box, Button } from '@mui/material';

const PantallaEvaluaciones= () => {
    const [mostrarEvaluaciones, setMostrarEvaluaciones] = useState(true);

    return (
        <Container>
            <Box my={2}>
                <CompSelectTable />
            </Box>

            <Box
                display="flex"
                flexDirection={{ xs: 'column', md: 'row' }}
                justifyContent="space-between"
                alignItems="center"
                mb={2}
                p={2}
            >
                <Box
                    display="flex"
                    flexDirection="row"
                    justifyContent="flex-start"
                    mb={{ xs: 2, md: 0 }}
                >
                    <Button
                        onClick={() => setMostrarEvaluaciones(true)}
                        sx={{
                            fontFamily: 'Montserrat',
                            color: mostrarEvaluaciones ? '#164773' : '#8b8f97',
                            backgroundColor: 'transparent',
                            fontSize: '20px',
                            fontWeight: 800,
                            lineHeight: '16px',
                            textAlign: 'left',
                            mr: 1,
                            '&:hover': { backgroundColor: 'transparent' }
                        }}
                    >
                        Evaluaciones
                    </Button>
                    <Button
                        onClick={() => setMostrarEvaluaciones(false)}
                        sx={{
                            fontFamily: 'Montserrat',
                            color: mostrarEvaluaciones ? '#8b8f97' : '#164773',
                            backgroundColor: 'transparent',
                            fontSize: '20px',
                            fontWeight: 800,
                            lineHeight: '16px',
                            textAlign: 'left',
                            '&:hover': { backgroundColor: 'transparent' }
                        }}
                    >
                        Registro de Inasistencias
                    </Button>
                </Box>
                <Box
                    sx={{
                        width: { xs: '100%', md: '178.08px' },
                        height: '58.04px',
                        backgroundColor: '#e4e4f4',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '5px',
                        p: 1,
                        mt: { xs: 2, md: 0 }
                    }}
                >
                    <DescriptionOutlinedIcon sx={{ fontSize: '30px', color: '#164773', mr: 1 }} />
                    <span style={{ fontFamily: 'Montserrat', fontSize: '15.83px', fontWeight: 700, lineHeight: '21.11px', textAlign: 'left', color: '#164773' }}>
                        Enviar reporte
                    </span>
                </Box>
            </Box>

            {mostrarEvaluaciones ? <DataTable /> : <RegistroInasistencias />}
        </Container>
    );
};

export default PantallaEvaluaciones;
