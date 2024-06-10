import React from "react";
import { Box, Grid, Stack, Button, Typography } from "@mui/material";
import { useMediaQuery, useTheme } from "@mui/material";
import { useState } from "react";
import {
  OutlinedInput,
  InputAdornment,
  IconButton,
  FormControl,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function InputChangesProfile() {
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const md = useMediaQuery(theme.breakpoints.down("md"));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    state: "",
    city: "",
    country: "",
    phoneNumber: "",
    fax: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulario enviado:", formData);
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "20px"
      }}
    >
      <Stack spacing={2} sx={{ width: "100%", maxWidth: "600px" }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {[
              { label: "Username", name: "name", placeholder: "Sam" },
              { label: "Email address", name: "email", placeholder: "xyz@gmail.com" },
              { label: "Phone Number", name: "phoneNumber", placeholder: "123-098-345-09" },
              { label: "Fax", name: "fax", placeholder: "1238" },
              { label: "Address", name: "address", placeholder: "xyz" },
              { label: "City", name: "city", placeholder: "Buenos Aires" },
              { label: "State", name: "state", placeholder: "kjgf" },
            ].map((field, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "14px",
                    marginBottom: "5px"
                  }}
                >
                  {field.label}
                </Typography>
                <OutlinedInput
                  fullWidth
                  required
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#858585",
                    borderRadius: "8px",
                    height: "56px",
                    border: "1px solid #c4c4c4"
                  }}
                />
              </Grid>
            ))}
            <Grid item xs={12} md={6}>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "14px",
                  marginBottom: "5px"
                }}
              >
                Country
              </Typography>
              <FormControl fullWidth>
                <OutlinedInput
                  placeholder="Argentina"
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton>
                        <ExpandMoreIcon />
                      </IconButton>
                    </InputAdornment>
                  }
                  sx={{
                    borderRadius: "8px",
                    backgroundColor: "#FFFFFF",
                    height: "56px",
                    border: "1px solid #c4c4c4"
                  }}
                />
              </FormControl>
            </Grid>
          </Grid>
          <Stack sx={{ alignItems: "center", marginTop: "20px" }}>
<Button
  type="submit"
  variant="contained"
  sx={{
    width: xs ? "140px" : "299.5px",
    height: xs ? "33px" : "56px",
    borderRadius: "10px",
    backgroundColor: "#2EA4FE",
    color: "#000",
    fontSize: "20px",
    fontWeight: 600,
    lineHeight: "30px",
  }}
>
              Guardar Cambios
            </Button>
          </Stack>
        </form>
      </Stack>
    </Box>
  );
}
