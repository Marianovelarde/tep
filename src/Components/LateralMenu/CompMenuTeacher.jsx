import { useState } from "react";
import { Stack, Typography, useMediaQuery } from "@mui/material";
import { Link } from "react-router-dom";
import logo from "../../assets/imgLogin/LogoColor.png";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import TuneIcon from "@mui/icons-material/Tune";
import iconFrame from "../../assets/icons/iconFrame.svg";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import { useTheme } from "@emotion/react";
import CompAcordeonMenu from "./CompAcordeonMenu";
import { useNavigate } from "react-router-dom";

const CompMenuTeacher = ({ open, setOpen }) => {
  const arrayAxample = [
    {
      name: "Unit 1: Hello world!",
      state: "En progreso",
      to: "unit1",
    },
    {
      name: "Unit 2: Look at that book",
      state: "En progreso",
      to: "unit2",
    },
    {
      name: "Unit 3: Let's eat",
      state: "En progreso",
      to: "unit3",
    },
    {
      name: "Unit 4: My family and Friends",
      state: "En progreso",
      to: "unit4",
    },
    {
      name: "Unit 5: Places and Directions",
      state: "Sin iniciar",
      to: "unit5",
    },
    {
      name: "Unit 6: Work and Leisure",
      state: "Sin iniciar",
      to: "unit6",
    },
    {
      name: "Unit 7: Shopping and fashion",
      state: "Sin iniciar",
      to: "unit7",
    },
    {
      name: "Unit 8: Shopping and fashion",
      state: "Sin iniciar",
      to: "unit8",
    },
    {
      name: "Unit 9: Shopping and fashion",
      state: "Sin iniciar",
      to: "unit9",
    },
    {
      name: "Unit 10: Shopping and fashion",
      state: "Sin iniciar",
      to: "unit10",
    },
    {
      name: "Unit 11: Shopping and fashion",
      state: "Sin iniciar",
      to: "unit11",
    },
    {
      name: "Aditional Exercises",
      state: "Sin iniciar",
      to: "unit7",
    },
  ];

  const [openContentStudyMaterial, setOpenContentStudyMaterial] =
    useState(false);
  const [activeItemId, setActiveItemId] = useState(1);
  const navigate = useNavigate();

  const handleItemClick = (itemId, to) => {
    setActiveItemId(itemId);
    setOpen(false);
    navigate(to);
  };

  const menuItems = [
    {
      id: 1,
      text: "Real World A1",
      to: "",
    },
    {
      id: 2,
      icon: <PersonOutlineOutlinedIcon sx={{ fontSize: "20px" }} />,
      text: "Estudiantes",
      to: "estudiantes",
    },
    {
      id: 3,
      text: "Chat",
      icon: <ChatOutlinedIcon sx={{ fontSize: "20px" }} />,
      to: "chat",
    },
    {
      id: 4,
      icon: <TuneIcon sx={{ fontSize: "20px" }} />,
      text: "Settings",
      to: "academicManagement",
    }, // Define la ruta correspondiente
  ];

  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const lg = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <Stack
      position="fixed"
      height="100vh"
      zIndex={5}
      bottom={0}
      backgroundColor="white"
      left={lg ? 0 : open ? 0 : "-100%"}
      top={lg ? 0 : "65px"}
      sx={{
        transition: "left 1s !important",
        width: xs || md ? "100%" : "300px",
        boxShadow: xs ? "none" : "0px 0px 5px 0px rgba(0,0,0,0.5)",
      }}
    >
      <Stack
        sx={{
          display: "flex",
          justifyContent: "center",
          alingItems: "center",
          margin: xs ? "80px 30px 5px 5px" : "35px 15px 0px 35px",
          width: "100%",
          marginTop: xs ? "0px" : "",
        }}
      >
        <img
          src={logo}
          alt="Logo"
          style={{ width: "150px", marginLeft: "25px" }}
        />
      </Stack>
      <Stack
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          marginTop: "30px",
          borderBottom: xs ? "none" : "1px solid lightgray",
        }}
      >
        <iconFrame sx={{ fontSizing: "20px" }} />
      </Stack>
      {md ? (
        <Stack sx={{ marginTop: "60px" }}>
          <CompAcordeonMenu />
        </Stack>
      ) : (
        ""
      )}
      <Stack sx={{ paddingLeft: xs ? "55px" : "40px" }}>
        {menuItems.map((item) => (
          <>
            <Link to={item.to} key={item.id} style={{ textDecoration: "none" }}>
              <Stack
                onClick={() => handleItemClick(item.id)}
                color={activeItemId === item.id ? "#98A2B2" : "#8988AA"}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "left",
                  gap: "15px",
                  marginTop: "35px",
                  cursor: "pointer",
                }}
              >
                {item.icon}
                <Typography variant="p">{item.text}</Typography>
              </Stack>
            </Link>
            {item.id === 1 && activeItemId === 1 && (
              <Stack
                sx={{
                  width: "100%",
                  paddingTop: "10px",
                  position: "relative",
                  right: "20px",
                }}
              >
                <Typography
                  color="primary"
                  sx={{
                    marginLeft: "20px",
                    marginTop: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "start",
                    gap: "8px",
                    cursor: "pointer",
                    fontSize: xs ? "14px" : "16px",
                    width: "300px",
                  }}
                  onClick={() => {
                    setOpenContentStudyMaterial(!openContentStudyMaterial);
                    navigate("contenido");
                  }}
                >
                  <img src={iconFrame} alt="" sx={{ fontSize: "20px" }} />
                  Contenido
                  {openContentStudyMaterial ? (
                    <KeyboardArrowDownIcon
                      sx={{
                        fontSize: "20px",
                        position: "relative",
                        left: "30px",
                      }}
                    />
                  ) : (
                    <KeyboardArrowUpIcon
                      sx={{
                        fontSize: "20px",
                        position: "relative",
                        left: "30px",
                      }}
                    />
                  )}
                </Typography>
                {openContentStudyMaterial && (
                  <Stack sx={{ marginLeft: "55px" }}>
                    {arrayAxample.map((item, index) => (
                      <Typography
                        variant="p"
                        key={index}
                        sx={{
                          fontSize: "1rem",
                          fontWeight: "400",
                          lineHeigth: "20px",
                          marginTop: "10px",
                        }}
                      >
                        <Link style={{ color: "#8A99A6" }} to={item.to}>
                          {item.name.split(":")[0]}
                        </Link>
                      </Typography>
                    ))}
                  </Stack>
                )}
              </Stack>
            )}
          </>
        ))}
      </Stack>
    </Stack>
  );
};

export default CompMenuTeacher;
