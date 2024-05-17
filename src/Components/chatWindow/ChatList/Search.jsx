import {
  InputAdornment,
  OutlinedInput,
  Stack,
  useMediaQuery,
  useTheme,
 
} from "@mui/material";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar (){
     const theme =useTheme()
     const xs = useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <Stack >
      <OutlinedInput
        required
        placeholder='  Busca aqui'
        sx={{
         
          color: "#858585",
          borderRadius: "40px",
          width: xs ?'320px': '443px' ,
          height: "40px",
          border: "none",
          top:'15px ',
        
        }}
        startAdornment={
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        }
      />
    </Stack>
  );
};

