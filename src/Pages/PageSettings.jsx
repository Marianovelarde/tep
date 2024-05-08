import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import CompSelectTable from '../components/tabla/CompSelectTable';
import DataTable from '../components/tabla/CompTablaEstudiantes';
import RegistroInasistencias from '../components/tabla/CompTableInasistencias';
import { useState } from 'react';
import { Container } from '@mui/material';
import RectangleComponent from '../components/rectangulo/CompRectangulo';
const PageSettings = () => {
    const [mostrarEvaluaciones, setMostrarEvaluaciones] = useState(true);

    return (
        <Container>
            <RectangleComponent></RectangleComponent>

            <div>
                <CompSelectTable />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', padding: "20px" }}>
                <div className='mt-5 ml-4' >
                    <button
                        style={{
                            fontFamily: 'Montserrat',
                            color: mostrarEvaluaciones ? '#164773' : '#8b8f97',
                            backgroundColor: 'transparent',
                            border: 'none',
                            outline: 'none',
                            cursor: 'pointer',
                            fontSize: '20px',
                            fontWeight: 800,
                            lineHeight: '16px',
                            textAlign: 'left',
                            marginRight: '10px',
                        }}
                        onClick={() => setMostrarEvaluaciones(true)}
                    >
                        Evaluaciones
                    </button>
                    <button
                        style={{
                            fontFamily: 'Montserrat',
                            color: mostrarEvaluaciones ? '#8b8f97' : '#164773',
                            backgroundColor: 'transparent',
                            border: 'none',
                            outline: 'none',
                            cursor: 'pointer',
                            fontSize: '20px',
                            fontWeight: 800,
                            lineHeight: '16px',
                            textAlign: 'left',
                        }}
                        onClick={() => setMostrarEvaluaciones(false)}
                    >
                        Registro de Inasistencias
                    </button>
                </div>
                <div style={{ width: '178.08px', height: '58.04px', backgroundColor: '#e4e4f4', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '5px', padding: '10px' }}>
                    <DescriptionOutlinedIcon style={{ fontSize: '30px', color: '#164773', marginRight: '10px' }} />
                    <span style={{ fontFamily: 'Montserrat', fontSize: '15.83px', fontWeight: 700, lineHeight: '21.11px', textAlign: 'left', color: '#164773' }}>Enviar reporte</span>
                </div>
            </div>


            {mostrarEvaluaciones ? <DataTable /> : <RegistroInasistencias />}


        </Container>
    );
};

export default PageSettings;
