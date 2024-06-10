import {
  IconButton,
  InputAdornment,
  OutlinedInput,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';
import NotesIcon from '@mui/icons-material/Notes';
import ControlPointIcon from '@mui/icons-material/ControlPoint';
import TornadoIcon from '@mui/icons-material/Tornado';

const InputSearchExercises = () => {

  const theme= useTheme()

  const xs = useMediaQuery(theme.breakpoints.down('sm'))

  const md = useMediaQuery(theme.breakpoints.down('md'))
  const lg = useMediaQuery(theme.breakpoints.up('lg'))

  return (
    <Stack 
      direction={lg? "row" :'column'} 
      alignItems="center" 
      justifyContent="space-between" 
      spacing={6} 
      sx={{ marginLeft: '5px', marginRight: lg ? '-20px' : '-20x' }}
      
    >
     
      <OutlinedInput
        required
        placeholder='Search Units'
        sx={{
          backgroundColor: "white",
          color: "#858585",
          borderRadius: "5px",
          width: lg ? '250px' : '100%',
          height: "40px",
          border: "none",
         
        }}
        startAdornment={
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        }
      />
       <Stack direction="row"  spacing={2}   sx={{width:{xs:'100%',md:'330px'},  marginRight:md ? '-60px' :'',justifyContent:{ xs :'space-between' ,md:'end'}}}>
        <Stack direction={'row'} justifyContent={{xs :'start'}} >

        <IconButton>
          <ControlPointIcon sx={{ backgroundColor: 'white', color: 'black', borderRadius: '5px' }} />
        </IconButton>
        <IconButton>
        <Typography sx={{color:'black'}}>Agregar recursos</Typography>
        </IconButton>
        </Stack>
       <Stack direction={'row'} justifyContent={'end'} sx={{marginRight: md ? '-50px':''}}>

        <IconButton>
        <TornadoIcon  sx={{ backgroundColor: 'white', color: '#C7CED9', borderRadius: '5px' }}/>
        </IconButton>
        <IconButton>
          <AppRegistrationIcon sx={{ backgroundColor: 'white', color: '#C7CED9', borderRadius: '5px' }} />
        </IconButton>
        <IconButton>
          <NotesIcon sx={{ backgroundColor: 'white', color: '#C7CED9', borderRadius: '5px' }} />
        </IconButton>
</Stack>
      </Stack>
    </Stack>
  );
};

export default InputSearchExercises;
