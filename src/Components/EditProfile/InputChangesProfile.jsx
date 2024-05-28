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
        justifyContent: "center",
        alignItems: "center",
        display: "flex",
        
      }}
    >
      <Stack spacing={1} sx={{ width: xs ?'430px': "800px", margin: " 10px", }}>
        <Grid
          container
          rowSpacing={4}
          columnSpacing={3}
          sx={{ flex: "wrap", alignItems: "center", gap: "10px", }}
        >
          <Grid sx={{ margin: "10px auto" }}>
            <Typography
              sx={{
                fontFamily: xs ? "moserrat" : "poppins",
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
                  width: "350px",
                  height: "56px",
                  border: "none",
                  margin: "5px 0px",
                }}
              />
            </Stack>
          </Grid>
          <Grid sx={{ margin: "10px auto" }}>
            <Typography
              sx={{
                fontFamily: xs ? "moserrat" : "poppins",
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
                  width: "350px",
                  height: "56px",
                  border: "none",
                  margin: "5px 0px",
                }}
              />
            </Stack>
          </Grid>

          <Grid sx={{ margin: "10px auto" }}>
            <Typography
              sx={{
                fontFamily: xs ? "moserrat" : "poppins",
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
                  width: "350px",
                  height: "56px",
                  border: "none",
                  margin: "5px 0px",
                }}
              />
            </Stack>
          </Grid>
          <Grid sx={{ margin: "10px auto" }}>
            <Typography
              sx={{
                fontFamily: xs ? "moserrat" : "poppins",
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
                  width: "350px",
                  height: "56px",
                  border: "none",
                  margin: "5px 0px",
                }}
              />
            </Stack>
          </Grid>

          <Grid sx={{ margin: "10px auto" }}>
            <Typography
              sx={{
                fontFamily: xs ? "moserrat" : "poppins",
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
                  width: "350px",
                  height: "56px",
                  border: "none",
                  margin: "5px 0px",
                }}
              />
            </Stack>
          </Grid>

          <Grid sx={{ margin: "10px auto" }}>
            <Typography
              sx={{
                fontFamily: xs ? "moserrat" : "poppins",
                lineHeight: "22px",
                fontSize: "14px",
                margin: "0px 0px 0px 5px",
              }}
            >
              Country
            </Typography>
            <Stack>
              <FormControl sx={{ width: { md: "350px", xs: "350px" } }}>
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
          <Grid sx={{ margin: "10px auto" }}>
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
                  width: "350px",
                  height: "56px",
                  border: "none",
                  margin: "5px 0px",
                }}
              />
            </Stack>
          </Grid>
          <Grid sx={{ margin: "10px auto" }}>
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
                  width: "350px",
                  height: "56px",
                  border: "none",
                  margin: "5px 0px",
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
              width: xs ? "140px" : "220px",
              height: xs ? "33px" : "50px",
              borderRadius: "10px",
              padding: "10px 20px 10px 20px",
              backgroundColor: "#2EA4FE",
              color: "#000000",
              fontSize: xs ? "11px" : "20px",
              lineHeight: "30px",
              margin: "25px",
            }}
          >
            Guardar Cambios
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
