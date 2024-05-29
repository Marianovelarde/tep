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
  const md = useMediaQuery(theme.breakpoints.down('md'))
  const lg = useMediaQuery(theme.breakpoints.up('md'))

  return (
    <Stack 
      direction={lg? "row" :'column'} 
      alignItems="center" 
      justifyContent="space-between" 
      spacing={2} 
      sx={{ marginLeft: '70px', marginRight: '70px' }}
    >
     
      <OutlinedInput
        required
        placeholder='Search Units'
        sx={{
          backgroundColor: "white",
          color: "#858585",
          borderRadius: "5px",
          width: md ? '450px': '260px',
          height: "40px",
          border: "none",
        }}
        startAdornment={
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        }
      />
       <Stack direction="row"  spacing={2}  sx={{width:{xs:'500px'},justifyContent:{ xs :'space-between' ,md:'end'}}}>
        <Stack direction={'row'} justifyContent={{xs :'start'}}>

        <IconButton>
          <ControlPointIcon sx={{ backgroundColor: 'white', color: 'black', borderRadius: '5px' }} />
        </IconButton>
        <IconButton>

        <Typography sx={{color:'black'}}>Agregar recursos</Typography>
        </IconButton>
        </Stack>
<Stack direction={'row'} justifyContent={'end'}>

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
