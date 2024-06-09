import React, { useState } from "react";
import {
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatListBulleted,
  FormatListNumbered,
  FormatAlignLeft,
  FormatAlignCenter,
  FormatAlignRight,
  InsertLink,
  InsertPhoto,
  Edit,
  Search,
} from '@mui/icons-material';
import {
  Divider,
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  Card,
  Chip,
  IconButton,
  InputAdornment,
  Stack,
  OutlinedInput,
  Table, 
  TableCell, 
  TableHead, 
  TableBody, 
  TableRow, 
  TableContainer,
  styled
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useMediaQuery } from '@mui/material';
import CompCardGray from '../Components/Cards/CompCardGray'
import SearchIcon from '@mui/icons-material/Search';


const DetailActivityPage = () => {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const lg = useMediaQuery(theme.breakpoints.up("md"));
  
  const [role, setRole] = useState("");

  const handleChange = (event) => {
    setRole(event.target.value);
  };

  const CustomScrollbarBox = styled(TableContainer)`
    overflow-x : auto;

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
    width:'25px'
  }

  ::-webkit-scrollbar-track {
    background: #e4e4f4;
  }

  ::-webkit-scrollbar-corner {
    background: transparent;
  }

  ::-webkit-scrollbar-button {
    display: none;
   
  }}
  `;

  return (
    <Box sx={{ padding: md ? "10px" : "20px", minHeight: "100vh",  alignItems: 'center', margin: md ? '0px' : '0px auto', width: lg ?'90%' :'95%' }}>
      <Stack sx={{ mt: '5%' }}>
        <CompCardGray />
      </Stack>
      <Stack sx={{maxWidth:(md || xs) ?'100%': '1500px',margin:'0px auto' }}>

      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, mt: 5 }}>
        <Typography
          variant="h5"
          sx={{
            fontFamily: "Montserrat",
            fontSize: "20px",
            color: "#242533",
            fontWeight: "bold",
          }}
          >
          Vocabulary Exercise: Match Greetings with Times of Day
        </Typography>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography
          variant="body1"
          sx={{
            fontFamily: "Montserrat",
            fontSize: "16px",
            color: "#164773"
          }}
          >
          Calificable / Límite de tiempo: 14/02/2024
        </Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Card sx={{  borderRadius: "8px", mb: 5,mt:'35px', boxShadow: 'none' }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Stack sx={{ display: 'flex', flexDirection: 'row' }}>
                <IconButton
                  variant="h6"
                  sx={{
                    fontFamily: "Montserrat",
                    fontSize: "20px",
                    color: "#164773",
                    fontWeight: "700"
                  }}
                >
                  Preguntas
                </IconButton>
                <Stack sx={{ width: '2px', height: '25px', margin: '10px', backgroundColor: 'black' }} />
                <IconButton sx={{ fontSize: '20px' }}>Respuestas</IconButton>
              </Stack>
         {lg   && ( 

           <Button variant="contained" sx={{ borderRadius: "20px" }}>
                Agregar pregunta
              </Button>
              )}
            </Box>

            <Box sx={{ mt: 4, border: "1px solid gray", borderRadius: "8px", p: '30px 30px 50px 30px' }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography
                  sx={{
                    fontFamily: "Montserrat",
                    fontSize:xs ? '14px': "16px",
                    color: "#606C80",
                    lineHeight:'40px'
                  }}
                >
                  1. Good evening - (<strong>Morning</strong> / Evening)
                </Typography>
                {lg && ( 

                  <Stack sx={{ display: 'flex', flexDirection: 'row' }}>
                  <IconButton><Edit /></IconButton>
                  <IconButton variant="outlined" sx={{ fontSize:xs ? '14px': '15px', p: '0px' }}>Editar</IconButton>
                </Stack>
                )}
              </Box>
              <Typography
                sx={{
                  fontFamily: "Montserrat",
                  fontSize:xs ? '14px': "16px",
                  color: "#606C80",
                  lineHeight:'40px'
                }}
              >
                2. Hello, how are you? - (<strong>Anytime</strong> / Night)
              </Typography>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card sx={{ p: '20px 20px 50px 20px', borderRadius: "8px", border:xs ? "" : '3px solid lightgray', boxShadow: 'none' }}>
            <Typography
              variant="h6"
              sx={{
                mb: 1,
                fontFamily: "Montserrat",
                fontSize: "20px",
                color: "#164773",
                }}
            >
              Editar actividad
            </Typography>
            <Divider sx={{ backgroundColor: 'gray' }} />

            <Stack sx={{ display: 'flex', flexDirection: 'row', mt: '25px', mb: '25px' }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "Montserrat",
                  fontSize:xs ? '14px': "18px",
                  color: "#1F2633",
                  mr: '15px',
                  fontWeight:800
                }}
              >
                Nombre:
              </Typography>
              <Typography sx={{
                fontFamily: "Montserrat",
                fontSize:xs ? '14px': "20px",
                color: "#1F2633",
                fontWeight:500
              }}>
                Vocabulary Exercise: Match Greetings with Times of Day
              </Typography>
            </Stack>

            <Typography style={{ fontWeight: "bold", color: "#1F2633", ml: '10px' }}>Contenido:</Typography>
            <Stack sx={{ border: '3px solid lightgray', p: '5px 0px 20px 0px', borderRadius: '12px', m:xs ?'0px': '8px',marginTop:xs?'25px':'' }}>
              <Box sx={{ display: "flex", flexDirection: "column", padding: "10px" }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2, borderBottom: '1px solid lightgray' }}>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}  ><FormatBold /></IconButton>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}><FormatItalic /></IconButton>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}><FormatUnderlined /></IconButton>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}><FormatListBulleted /></IconButton>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}><FormatListNumbered /></IconButton>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}><FormatAlignLeft /></IconButton>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}><FormatAlignCenter /></IconButton>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}><FormatAlignRight /></IconButton>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}><InsertLink /></IconButton>
                  <IconButton sx={{p:xs?'5px':'8px',color:'#1F2633'}}><InsertPhoto /></IconButton>
                </Box>
                <OutlinedInput
                  fullWidth
                  multiline
                  rows={4}
                  variant="outlined"
                  defaultValue={`1. Good evening - ( Morning / Evening )\n2. Hello, how are you? - ( Anytime / Night )`}
                  sx={{ mb: 2 }}
                  InputLabelProps={{ style: { fontFamily: "Montserrat", fontSize: "16px" } }}
                  InputProps={{ style: { fontFamily: "Montserrat", fontSize: "16px" } }}
                />
              </Box>
            </Stack>
            <Box sx={{ display: "flex", justifyContent: "flex-end", marginTop:xs ?'30px': '20px' }}>
              <Button variant="contained">Guardar cambios</Button>
            </Box>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ display: "flex", gap:xs ? 4 :2, padding: "10px", margin:xs ? ' 0px': '60px 0px 0px 0px' ,flexDirection:xs ?'column': 'row' }}>
        <OutlinedInput
          variant="outlined"
          placeholder="Buscar nombre"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon sx={{color:'gray'}} />
              </InputAdornment>
            ),
          }}
          sx={{ color:'black', width: xs ? '100%': "252px", height: "40px", backgroundColor: 'white', marginRight: '35px' }}
        />
        <OutlinedInput
          variant="outlined"
          placeholder="Estado: Todos"
          InputProps={{ style: { fontFamily: "Montserrat", fontSize: "16px" } }}
          sx={{ color:'black', width: xs ? '100%': "252px", height: "40px", backgroundColor: 'white' }}
        />
      </Box>

      <Box sx={{ mt: 4, border: '3px solid lightgray', width: '100%' }}>
        <CustomScrollbarBox sx={{ width: '100%' }}>
          
            <Table style={{ width: '100%', borderCollapse: 'collapse',marginBottom:'25px' }}>
              <TableHead>
                <TableRow>
                  <TableCell
                    style={{
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: xs ? '12px' : '20px',
                      fontWeight:xs? 800: 800,
                      color: '#164773',
                      padding: '12px',
                      textAlign: 'left',
                      width: '20%',
                        borderRight:'1px solid lightgray'
                    }}
                    >
                    Nombre del estudiante
                  </TableCell>
                  <TableCell
                    style={{
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: xs ? '12px' : '20px',
                      fontWeight:xs? 800: 800,
                      color: '#164773',
                      padding: '12px',
                      textAlign: 'center',
                      width: '20%',
                    }}
                  >
                    Fecha de entrega
                  </TableCell>
                  <TableCell
                    style={{
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: xs ? '12px' : '20px',
                      fontWeight:xs? 800: 800,
                      color: '#164773',
                      padding: '12px',
                      textAlign: 'center',
                      width: '20%',
                    }}
                  >
                    Estado
                  </TableCell>
                  <TableCell
                    style={{
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: xs ? '12px' : '20px',
                      fontWeight:xs? 800: 800,
                      color: '#164773',
                      padding: '12px',
                      textAlign: 'center',
                      width: '20%',
                      }}
                  >
                    Evaluación
                  </TableCell>
                  <TableCell
                    style={{
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: xs ? '12px' : '20px',
                      fontWeight:xs? 800: 800,
                      color: '#164773',
                      padding: '12px',
                      textAlign: 'center',
                      width: '20%',
                    }}
                  >
                    Acciones
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: xs ? '12px': '16px',
                      color: '#303972',
                      textAlign: 'left',
                      fontWeight: '700',
                      borderRight:'1px solid lightgray'
                    }}
                  >
                    Samanta William
                  </TableCell>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: '16px',
                      color: '#303972',
                      textAlign: 'center',
                      fontWeight: '600',
                    }}
                  >
                    29/01/2024
                  </TableCell>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: '16px',
                      color: '#164773',
                      textAlign: 'center',
                    }}
                  >
                    <Chip
                      label="Por entregar"
                      sx={{ backgroundColor: '#FFECB3', color: '#FF9800', fontSize: '14px' }}
                    />
                  </TableCell>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      color: '#606C80',
                      textAlign: 'center',
                      fontWeight: '500',
                      }}
                  >
                    <Chip label="Por revisar" sx={{ backgroundColor: '#FFF9C4', color: 'orange' }} />
                  </TableCell>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: xs ? '14px':'16px',
                      color: '#303972',
                      textAlign: 'center',
                      textDecoration: 'underline',
                      fontWeight: '700',
                    }}
                  >
                    Revisar
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize:xs ? '12px': '16px',
                      color: '#303972',
                      textAlign: 'left',
                      fontWeight: '700',
                        borderRight:'1px solid lightgray'
                    }}
                  >
                    Tony Soap
                  </TableCell>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: 'none',
                      fontFamily: 'Montserrat',
                      fontSize: '16px',
                      color: '#303972',
                      textAlign: 'center',
                      fontWeight: '600',
                    }}
                  >
                    29/01/2024
                  </TableCell>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: '1px solid #ddd',
                      fontFamily: 'Montserrat',
                      color: '#164773',
                      textAlign: 'center',
                      fontWeight: '500',
                    }}
                  >
                    <Chip
                      label="Entregada"
                      sx={{ backgroundColor: '#C8E6C9', color: '#4CAF50', fontWeight: '500' }}
                    />
                  </TableCell>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: '1px solid #ddd',
                      fontFamily: 'Montserrat',
                      color: '#606C80',
                      textAlign: 'center',
                      fontWeight: '500',
                    }}
                  >
                    <Chip label="Por revisar" sx={{ backgroundColor: '#FFF9C4', color: 'orange' }} />
                  </TableCell>
                  <TableCell
                    style={{
                      padding: '8px',
                      borderBottom: '1px solid #ddd',
                      fontFamily: 'Montserrat',
                      color: '#303972',
                      textAlign: 'center',
                      textDecoration: 'underline',
                      fontWeight: '700',
                      fontWeight:xs?'12px':'16px'
                      }}
                  >
                    Revisar
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          
        </CustomScrollbarBox>
      </Box>
                    </Stack>
    </Box>
  );
};

export default DetailActivityPage;
