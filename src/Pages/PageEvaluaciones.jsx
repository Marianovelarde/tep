import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import CompSelectTable from '../Components/Tables/CompSelectTable';
import DataTable from '../Components/Tables/CompTablaEstudiantes';
import RegistroInasistencias from '../Components/Tables/CompTableInasistencias';
import { useState } from 'react';
import { Box, Button,Stack,useTheme,useMediaQuery } from '@mui/material';
import CompCardGray from '../Components/Cards/CompCardGray';

const PageEvaluaciones= () => {
    const [mostrarEvaluaciones, setMostrarEvaluaciones] = useState(true);

    const theme =useTheme()
    const xs= useMediaQuery(theme.breakpoints.down('sm'))
    const md= useMediaQuery(theme.breakpoints.down('md'))
    const lg= useMediaQuery(theme.breakpoints.up('md'))
    

    return (
        <Box sx={{alingItems:'center',margin:'0px auto',width:'95%'}} >

           <Stack sx={{mt:'5%'}}>
            <CompCardGray />
           </Stack >
          <Stack sx={{
            maxWidth:{xs:'100%',md:'100%', lg:'1700px'},
            m:'0px auto'
          }} >

            <Box my={2}>
                <CompSelectTable />
            </Box>

            <Box
                display="flex"
                flexDirection={{ xs: 'column', md: 'row' }}
                justifyContent="space-between"
                alignItems="center"
                mb={2}
               
                mt={5}
                p={2}
              
             
            >
                <Box
                    display="flex"
                    flexDirection="row"
                    justifyContent="flex-start"
                    mb={{ xs: 2, md: 0 }}
                    sx={{ml:'45px',   m:{xs:'0px auto'},}}
                >
                    <Button
                        onClick={() => setMostrarEvaluaciones(true)}
                        sx={{
                            fontFamily: 'Montserrat',
                            color: mostrarEvaluaciones ? '#164773' : '#8b8f97',
                            backgroundColor: 'transparent',
                            fontSize: xs ? '16px': '20px',
                            fontWeight:mostrarEvaluaciones ? 800: 500,
                            lineHeight: '16px',
                            textAlign: 'left',
                            boxShadow:'none',
                            mr: 1,
                            '&:hover': { backgroundColor: 'transparent' }
                        }}
                    >
                        Evaluaciones
                    </Button>
                    <Stack sx={{width:'1px',backgroundColor:'gray',margin:' 2px 5px' }}/>
                    
                    <Button
                        onClick={() => setMostrarEvaluaciones(false)}
                        sx={{
                            fontFamily: 'Montserrat',
                            color: mostrarEvaluaciones ? '#8b8f97' : '#164773',
                            backgroundColor: 'transparent',
                            fontSize: xs? '16px': '20px',
                            fontWeight: mostrarEvaluaciones ? 500: 800,
                            lineHeight: '16px',
                            textAlign: 'left',
                            boxShadow:'none',
                            width:xs ? '245px' : '350px',
                            
                            
                            '&:hover': { backgroundColor: 'transparent' },
                            '&:active':{ fontWeight:800}
                        }}
                    >
                        Registro de Inasistencias
                    </Button>
                </Box>

                <Box sx={{ width: '100%', display: 'flex', justifyContent: { xs: 'flex-end', md: 'flex-end', lg: 'flex-end' },p:'10px' }}>
      <Box
        sx={{
          width: { xs: '180px', md: '178.08px' },
          height: '58.04px',
          backgroundColor: '#e4e4f4',
          display: 'flex',
          alignItems: 'center',
          borderRadius: '5px',
          mt: { xs: 5, md: 0 },
           mr:'10px'
        }}
        >
        <DescriptionOutlinedIcon sx={{ fontSize: '30px', color: '#164773', mr: 1 }} />
        <Stack
          sx={{
              fontFamily: 'Montserrat',
            fontSize: '16px',
            fontWeight: 700,
            lineHeight: '21.11px',
            textAlign: 'left',
            color: '#164773',
            padding: '5px',
           
          }}
        >
          Exportar a PDF
        </Stack>
      </Box>
    </Box>
            </Box>

            {mostrarEvaluaciones ? <DataTable /> : <RegistroInasistencias />}
            </Stack>
        </Box>
    );
};

export default PageEvaluaciones;
