import React, { useState } from "react";
import {
  Box,
  Checkbox,
  IconButton,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  ToggleButton,
  ToggleButtonGroup,
  Stack,
  OutlinedInput,
} from "@mui/material";
import {
  ArrowForward as ArrowForwardIcon,
  ControlPoint as ControlPointIcon,
  Edit as EditIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
  Sort as SortIcon,
  ViewModule as ViewModuleIcon,
  ViewList as ViewListIcon,
} from "@mui/icons-material";
import { useTheme } from "@mui/material";
import CompCardGray from "../../Components/Cards/CompCardGray";
import IconRedirect from "../../assets/icons/iconRedirect.svg";

const initialActividades = [
  {
    id: 1,
    nombre: "Pagina 1",
    seleccionado: true,
    url: "http://localhost:5173/book/unit4/page1",
  },
  {
    id: 2,
    nombre: "Pagina 2",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page2",
  },
  {
    id: 3,
    nombre: "Pagina 3",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page3",
  },
  {
    id: 4,
    nombre: "Pagina 4",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page4",
  },
  {
    id: 5,
    nombre: "Pagina 5",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page5",
  },
  {
    id: 6,
    nombre: "Pagina 6",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page6",
  },
  {
    id: 7,
    nombre: "Pagina 7",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page7",
  },
  {
    id: 8,
    nombre: "Pagina 8",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page8",
  },
  {
    id: 9,
    nombre: "Pagina 9",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page9",
  },
  {
    id: 10,
    nombre: "Pagina 10",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page10",
  },
  {
    id: 11,
    nombre: "Pagina 11",
    seleccionado: true,
    url: "http://localhost:5173/book/unit4/page11",
  },
  {
    id: 12,
    nombre: "Pagina 12",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page12",
  },
  {
    id: 13,
    nombre: "Pagina 13",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page13",
  },
  {
    id: 14,
    nombre: "Pagina 14",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page14",
  },
  {
    id: 15,
    nombre: "Pagina 15",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page15",
  },
  {
    id: 16,
    nombre: "Pagina 16",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page16",
  },
  {
    id: 17,
    nombre: "Pagina 17",
    seleccionado: false,
    url: "http://localhost:5173/book/unit4/page17",
  },
];

const Unit4 = () => {
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const lg = useMediaQuery(theme.breakpoints.up("md"));
  const [view, setView] = useState("list");
  const [actividades, setActividades] = useState(initialActividades);

  const handleViewChange = (event, nextView) => {
    setView(nextView);
  };

  const handleCheckboxChange = (id) => {
    setActividades((prevActividades) =>
      prevActividades.map((actividad) =>
        actividad.id === id
          ? { ...actividad, seleccionado: !actividad.seleccionado }
          : actividad
      )
    );
  };

  console.log(actividades);

  return (
    <Stack sx={{ width: "90%", ml: "3%", mt: "5%" }}>
      <Stack>
        <CompCardGray />
      </Stack>
      <Stack
        sx={{
          maxWidth: "1700px",
          justifyContent: "center",
          ml: "5%",
        }}
      >
        <Box py={3}>
          <Typography
            variant="h4"
            color="#1F2633"
            fontFamily="Montserrat"
            sx={{ m: "40px 0px 10px 40px" }}
          >
            Unit 4: Hello world!
          </Typography>
        </Box>

        <Stack sx={{ alignItems: lg ? "flex-start" : "center" }}>
          <OutlinedInput
            required
            placeholder="Buscar"
            sx={{
              backgroundColor: "white",
              color: "#858585",
              borderRadius: "8px",
              width: lg ? "400px" : "90%",
              height: "50px",
              border: "none",
              mb: "30px",
              ml: "40px",
            }}
            startAdornment={
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            }
          />
        </Stack>
        <Box
          display="flex"
          justifyContent={"flex-start"}
          flexWrap="wrap"
          mt={xs ? 2 : 0}
          sx={{ ml: "40px" }}
        >
          <IconButton>
            <ControlPointIcon
              sx={{ mr: 1, mb: 1, color: "#606C80", borderRadius: "5px" }}
            />
          </IconButton>
          <IconButton sx={{ mr: 1, mb: 1, color: "#606C80" }}>
            <FilterListIcon />
          </IconButton>
          <IconButton sx={{ mr: 1, mb: 1, color: "#606C80" }}>
            <SortIcon />
          </IconButton>
          <IconButton sx={{ mb: 1, color: "#606C80" }}>
            <EditIcon />
          </IconButton>
        </Box>
        {lg && (
          <Box
            mb={2}
            display="flex"
            justifyContent={xs ? "center" : "flex-end"}
            alignItems="center"
          >
            <ToggleButtonGroup
              value={view}
              exclusive
              onChange={handleViewChange}
              aria-label="view change"
            >
              <ToggleButton
                value="module"
                aria-label="module view"
                sx={{ color: "#606C80", textTransform: "none" }}
              >
                <ViewModuleIcon />
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "Montserrat",
                    fontSize: "12px",
                    color: "#606C80",
                    ml: 1,
                  }}
                >
                  Board View
                </Typography>
              </ToggleButton>
              <ToggleButton
                value="list"
                aria-label="list view"
                sx={{ color: "#606C80", textTransform: "none" }}
              >
                <ViewListIcon />
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "Montserrat",
                    fontSize: "12px",
                    color: "#606C80",
                    ml: 1,
                  }}
                >
                  List View
                </Typography>
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        )}

        <TableContainer
          component={Paper}
          sx={{
            border: "1px solid lightgray",
            margin: "35px auto",
            boxShadow: "none",
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    fontFamily: "Montserrat",
                    fontSize: "16px",
                    color: "#164773",
                  }}
                >
                  Ir a la actividad
                </TableCell>
                <TableCell
                  sx={{
                    fontFamily: "Montserrat",
                    fontSize: "16px",
                    color: "#164773",
                  }}
                >
                  Actividades
                </TableCell>
                <TableCell
                  sx={{
                    fontFamily: "Montserrat",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#164773",
                    borderLeft: "1px solid lightgray",
                    textAlign: "center",
                  }}
                >
                  Seleccionar para editar
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {actividades.map((actividad) => (
                <TableRow key={actividad.id}>
                  <TableCell sx={{ textAlign: "center" }}>
                    <a href={actividad.url}>
                      <img
                        src={IconRedirect}
                        alt="img"
                        style={{ cursor: "pointer" }}
                      />
                    </a>
                  </TableCell>
                  <TableCell
                    sx={{
                      fontFamily: "Montserrat",
                      fontSize: "16px",
                      color: "#164773",
                    }}
                  >
                    {actividad.nombre}
                  </TableCell>
                  <TableCell
                    sx={{
                      borderLeft: "1px solid lightgray",
                      textAlign: "center",
                    }}
                  >
                    <Checkbox
                      checked={actividad.seleccionado}
                      onChange={() => handleCheckboxChange(actividad.id)}
                      sx={{ color: "#164773", m: "0px auto" }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    </Stack>
  );
};

export default Unit4;
