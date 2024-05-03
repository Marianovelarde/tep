import {
  IconButton,
  InputAdornment,
  OutlinedInput,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";

const InputSearch = ({ width, placeholder, mt = { xs: "0", md: "0" } }) => {
  return (
    <Stack marginTop={{ xs: mt.xs, md: mt.md }}>
      <OutlinedInput
        required
        placeholder={placeholder}
        sx={{
          backgroundColor: "#F3F4F6",
          color: "#858585",
          borderRadius: "40px",
          width: width,
          height: "40px",
          border: "none",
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

export default InputSearch;
