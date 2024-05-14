import React from "react";
import { Box, Grid, Button, Typography } from "@mui/material";
import { useState } from "react";
import {
  OutlinedInput,
  InputAdornment,
  Stack,
  IconButton,
  FormControl,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function InputChangesProfile() {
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
    <Stack
      sx={{  width: "100%", alignItems: "center" }}
    >
      <Box
        sx={{
         
          margin: "10px auto",
          alignItems: "center",
        }}
      >
        <form onSubmit={handleSubmit}>
          <Grid
            container
            spacing={3}
            sx={{
              margin: "20px auto",
              width: "40%",
              margin: "10px auto",
              alignItems: "center",
            }}
          >
            <Grid
              item
              xs={12}
              sm={6}
              md={8}
              lg={6}
              columnSpacing={3}
              sx={{ marginLeft: "0px" }}
            >
              <Typography
                sx={{
                  fontFamily: "poppins",
                  lineHeight: "22px",
                  fontSize: "14px",
                }}
              >
                Username
              </Typography>
              <Stack>
                <OutlinedInput
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Sam"
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#858585",
                    borderRadius: "8px",
                    width: "299px",
                    height: "56px",
                    border: "none",
                    margin: "10px 0px",
                  }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} columnSpacing={3}>
              <Typography
                sx={{
                  fontFamily: "poppins",
                  lineHeight: "22px",
                  fontSize: "14px",
                }}
              >
                Email address
              </Typography>
              <Stack>
                <OutlinedInput
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="juan@gmail.com"
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#858585",
                    borderRadius: "8px",
                    width: "299px",
                    height: "56px",
                    border: "none",
                    margin: "10px 0px",
                  }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} columnSpacing={3}>
              <Typography
                sx={{
                  fontFamily: "poppins",
                  lineHeight: "22px",
                  fontSize: "14px",
                }}
              >
                Phone Number
              </Typography>
              <Stack>
                <OutlinedInput
                  required
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="123-098-598-40"
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#858585",
                    borderRadius: "8px",
                    width: "299px",
                    height: "56px",
                    border: "none",
                    margin: "10px 0px",
                  }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} columnSpacing={3}>
              <Typography
                sx={{
                  fontFamily: "poppins",
                  lineHeight: "22px",
                  fontSize: "14px",
                }}
              >
                Fax
              </Typography>
              <Stack>
                <OutlinedInput
                  required
                  value={formData.fax}
                  onChange={handleChange}
                  placeholder="1235"
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#858585",
                    borderRadius: "8px",
                    width: "299px",
                    height: "56px",
                    border: "none",
                    margin: "10px 0px",
                  }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} columnSpacing={3}>
              <Typography
                sx={{
                  fontFamily: "poppins",
                  lineHeight: "22px",
                  fontSize: "14px",
                }}
              >
                Address
              </Typography>
              <Stack>
                <OutlinedInput
                  required
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Av 9 julio 2312"
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#858585",
                    borderRadius: "8px",
                    width: "299px",
                    height: "56px",
                    border: "none",
                    margin: "10px 0px",
                  }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} columnSpacing={3}>
              <Typography
                sx={{
                  fontFamily: "poppins",
                  lineHeight: "22px",
                  fontSize: "14px",
                  margin: "0px 0px 0px 5px",
                }}
              >
                Country
              </Typography>
              <Stack>
                <FormControl sx={{ width: { md: "299px", xs: "80%" } }}>
                  <OutlinedInput
                    sx={{
                      borderRadius: "8px",
                      backgroundColor: "#FFFFFF",
                      height: "56px",

                      border: "none",
                    }}
                    size="small"
                    placeholder="Argentina"
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton>
                          <ExpandMoreIcon />
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                </FormControl>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} columnSpacing={3}>
              <Typography
                sx={{
                  fontFamily: "poppins",
                  lineHeight: "22px",
                  fontSize: "14px",
                }}
              >
                City
              </Typography>
              <Stack>
                <OutlinedInput
                  required
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Buenos Aires"
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#858585",
                    borderRadius: "8px",
                    width: "299px",
                    height: "56px",
                    border: "none",
                    margin: "10px 0px",
                  }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} columnSpacing={3}>
              <Typography
                sx={{
                  fontFamily: "poppins",
                  lineHeight: "22px",
                  fontSize: "14px",
                }}
              >
                State
              </Typography>
              <Stack>
                <OutlinedInput
                  required
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="sxsx"
                  sx={{
                    backgroundColor: "#FFFFFF",
                    color: "#858585",
                    borderRadius: "8px",
                    width: "299px",
                    height: "56px",
                    border: "none",
                    margin: "10px 0px",
                  }}
                />
              </Stack>
            </Grid>
          </Grid>
          <Stack sx={{ alignItems: "center" }}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                width: "220px",
                height: "50px",
                borderRadius: "10px",
                padding: "10px 20px 10px 20px",
                backgroundColor: "#2EA4FE",
                color: "#000000",
                fontSize: "20px",
                lineHeight: "30px",
                margin:'25px'
              }}
            >
              Guardar Cambios
            </Button>
          </Stack>
        </form>
      </Box>
    </Stack>
  );
}
