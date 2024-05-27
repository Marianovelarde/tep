import {
  Button,
  Divider,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Grid,
  useMediaQuery,
} from "@mui/material";
import { Colors } from "../utils/Colors";
import logo from "../assets/imgLogin/LOGO.png";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const PageLogin = () => {
  const navigate = useNavigate();
  const [valor, setValor] = useState("");
   
  const xs = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  const handleLogin = () => {
    if (valor === "10") { // Convertido a cadena de texto
      navigate("/homeTeacher");
    } else if (valor === "20") { // Convertido a cadena de texto
      navigate("/homeStudent");
    }
  };

  const Content = (
    <>
      <img
        src={logo}
        alt="Logo TEP"
        style={{ width: xs? '176px': '80%', maxWidth: '360px', height: xs? '115px ': 'auto', marginBottom: xs ? '60px': '20px' }}
      />
      <Typography
        variant="h2"
        sx={{
          color: Colors.primary.contrastText,
          fontWeight: 800,
          fontSize: { xs: '20px', md: '48px', lg: '64px' },
          textAlign: 'center',
        }}
      >
        Bienvenido a Total Education Program
      </Typography>
    </>
  );

  const Form = (
    <Stack spacing={3} sx={{ width: xs ? '346px' :'100%', maxWidth: '450px' ,background:'white',height:{ xs:'440px'},borderRadius:'24px' ,alignItems:'center',marginTop:'40px',justifyContent:'top'}}>
      <Stack  sx={{marginTop:'45px',padding:'15px'}} >
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, fontSize: { xs: '24px', md: '32px', lg: '48px' }, textAlign: 'center',marginTop:'20px',marginBottom:'-20px'}}
          color={"primary"}
        >
          Ingresa a tu cuenta
        </Typography>
      </Stack>
      <TextField label="Correo electrónico" size= {xs ? 'small': 'none'} sx={{fontSize:{xs:'10px'} ,   width:{xs:'281px',md:'100%'},padding:' 3px 0px 10px '}} />
      <TextField label="Contraseña" size= {xs ? 'small': 'none'}  type="password" sx={{fontSize:{xs:'10px'} ,   width:{xs:'281px',md:'100%'},padding:' 3px 0px 10px ',
        }} />
      <Select
        displayEmpty
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        inputProps={{ "aria-label": "Without label" }}
        placeholder="Elegir rol"
        size={ xs ? 'small' : 'none'}
        sx={{width:{xs:'281px',md:'100%'},height:{xs:'40px',md:'70px'}}}
      >
        <MenuItem value="" sx={{'&:active': {
                backgroundColor: '#164773'}}} >Elegir Rol</MenuItem>
        <Divider />
        <MenuItem value="10"   >Docente</MenuItem> {/* Convertido a cadena de texto */}
        <Divider />
        <MenuItem value="20"  >Estudiante</MenuItem> {/* Convertido a cadena de texto */}
      </Select>

      <Button sx={{ height: xs?'35px': "56px",width:{xs:'287px'} }} onClick={handleLogin}>
        <Typography sx={{ fontWeight: 700, fontSize:xs? '16px':  "30px" }}>
          Ingresar
        </Typography>
      </Button>
      {xs && (
        <Stack sx={{ textAlign: 'center' }}>
          <Typography sx={{ color: '#8988AA', fontSize: '10px', width: { xs: '200px' },marginTop:'10px' }}>¿Olvidaste la Contraseña?</Typography>
          <Typography sx={{ color: '#8988AA', fontSize: '10px', width: { xs: '200px' },marginTop:'10px' }}>¿Necesitas ayuda para iniciar sesión?</Typography>
        </Stack>) }
    </Stack>
  );

  return (
    <Grid container rowSpacing={4} sx={{ height: '100vh' }}>
      {xs ? (
        <Stack
          sx={{
            backgroundColor: Colors.primary.main,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            height: '100vh',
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
              width:{xs:'336px'}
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
