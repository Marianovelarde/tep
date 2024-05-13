import {
  InputAdornment,
  OutlinedInput,
  Stack,
 
} from "@mui/material";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar (){
  return (
    <Stack >
      <OutlinedInput
        required
        placeholder='  Busca aqui'
        sx={{
         
          color: "#858585",
          borderRadius: "40px",
          width:'443px' ,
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

