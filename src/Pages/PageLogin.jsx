import { Autocomplete, TextField, Stack, Button, Typography, Grid, useMediaQuery,Box, useTheme } from "@mui/material";
import { Colors } from "../utils/Colors";
import logo from "../assets/imgLogin/LOGO.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PageLogin = () => {
  const navigate = useNavigate();
  const [valor, setValor] = useState("");

  const theme = useTheme()
  const xs = useMediaQuery( theme.breakpoints.down('sm'));
  const md = useMediaQuery(theme.breakpoints.down('md'));
  const lg = useMediaQuery( theme.breakpoints.up('lg'));
  const lgsx = useMediaQuery(theme.breakpoints.up('md'))

  const handleLogin = () => {
    if (valor === "Docente") {
      navigate("/homeTeacher");
    } else if (valor === "Estudiante") {
      navigate("/homeStudent");
    }
  };

  const options = [
    { label: "Docente", value: "10" },
    { label: "Estudiante", value: "20" },
  ];

  const Content = (
    <Stack sx={{  width:{xs:'300px',md:'300px',lgsx:'550px' , lg:'650px'}, marginLeft: '1%', marginTop:lg ? '-20px':'20px', alignItems: { xs: 'center', md: 'center', lg: 'flex-start' } }} >
    <img
      src={logo}
      alt="Logo TEP"
      style={{ width: xs ? '176px' : '80%', maxWidth: '360px', height: xs ? '115px' : 'auto', marginBottom: xs ? '30px' : '20px', margin:lg ? '': '0px auto' }}
    />
    <Typography
      variant="h2"
      sx={{
        color: Colors.primary.contrastText,
        fontWeight: 800,
        fontSize: { xs: '20px', md: '30px', lg: '64px' },
        textAlign: 'left',

        width:{xs:'350px',md:'350px',lgsx:'80%',lg:'90%'},
        margin:lg? "50px 0px": '25px auto 0px'
      }}
    >
      Bienvenido a Total Education Program
    </Typography>
  </Stack>
  );

  const Form = (
    <Stack spacing={4} sx={{  width: xs ? '346px' : '550px', maxWidth: md ? '450px' : '600px', background: 'white', height: { xs: '600px' ,lg: '430px' }, borderRadius: '24px', alignItems: 'center', marginTop: lg ? '-40px' :'60px', justifyContent: 'top',padding:'35px' }}>
      <Stack sx={{ marginTop: '45px', padding: '15px' }} >
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, fontSize: { xs: '24px', md: '32px', lg: '48px' }, textAlign: 'center', marginTop: '20px', marginBottom: '-20px', width: '100%' }}
          color={"primary"}
        >
          Ingresa a tu cuenta
        </Typography>
      </Stack>
      <Stack spacing={4} sx={{ width: '100%', padding: '0 20px' }}>
        <TextField label="Correo electrónico" size={xs ? 'small' : 'none'} sx={{ fontSize: { xs: '10px' }, width: '100%', padding: '3px 0px 10px' }} />
        <TextField label="Contraseña" size={xs ? 'small' : 'none'} type="password" sx={{ fontSize: { xs: '10px' }, width: '100%', padding: '3px 0px 10px' }} />
        <Autocomplete
          options={options}
          getOptionLabel={(option) => option.label}
          onChange={(event, newValue) => setValor(newValue?.label || "")}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Elegir rol"
              variant="outlined"
              size={xs ? 'small' : 'medium'}
              sx={{ width: '100%', backgroundColor: 'white', color: 'black' }}
            />
          )}
          sx={{ width: '100%', marginBottom: '16px' }}
        />
      </Stack>

      {(md || xs) ? (
        <Stack sx={{ width: '100%', padding: '0 20px' }}>
          <Button sx={{ height: xs ? '35px' : "56px", width: '100%',marginTop:{md: '50px',xs:'80px'} }} onClick={handleLogin}>
            <Typography sx={{ fontWeight: 700, fontSize: xs ? '16px' : "30px" }}>
              Ingresar
            </Typography>
          </Button>
        </Stack>
      ) :(
        <Stack sx={{ width: '100%', padding: '0 20px' }}>
          <Button sx={{ height: xs ? '35px' : "56px", width: '100%', marginTop: '70px' }} onClick={handleLogin}>
            <Typography sx={{ fontWeight: 700, fontSize: xs ? '16px' : "30px" }}>
              Ingresar
            </Typography>
          </Button>
        </Stack>
      ) }

      {md && (
        <Stack sx={{ textAlign: 'center', marginTop: '20px' }}>
          <Typography sx={{ color: '#8988AA', fontSize:{xs: '12px',md:'15px'}, width: { xs: '255px' }, margin: '10px auto' }}>¿Olvidaste la Contraseña?</Typography>
          <Typography sx={{ color: '#8988AA', fontSize:{xs: '12px',md:'15px'}, width: { xs: '255px' }, margin: '10px auto' }}>¿Necesitas ayuda para iniciar sesión?</Typography>
        </Stack>
      )}
    </Stack>
  );

  return (

    <Grid container rowSpacing={4} sx={{ height: '100vh' }}>
      {md ? (
        <Stack
          sx={{
            backgroundColor: Colors.primary.main,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            height: '100vh',
            width:'100%'
          }}
        >
          {Content}
          {Form}
        </Stack>
      ) : (
        <>
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              backgroundColor: Colors.primary.main,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '20px',
              width: { xs: '336px' }
            }}
          >
            {Content}
          </Grid>
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '20px',
            }}
          >
            {Form}
          </Grid>
        </>
      )}
    </Grid>
          
  );
};

export default PageLogin;
