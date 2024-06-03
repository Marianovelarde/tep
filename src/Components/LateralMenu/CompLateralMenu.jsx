import { useState } from "react";
import { Stack, Typography, useMediaQuery } from "@mui/material";
import { Link } from "react-router-dom";
import logo from "../../assets/imgLogin/LogoColor.png";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import TuneIcon from "@mui/icons-material/Tune";
import iconFrame from "../../assets/icons/iconFrame.svg";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useTheme } from "@emotion/react";

const CompLateralMenu = ({open, setOpen}) => {

  const arrayAxample = [
    {
      name:"Unit 1: Hello world!",
      state: "En progreso"
    },
    {
      name:"Unit 2: Look at that book",
      state: "En progreso"
    },
    {
      name:"Unit 3: Let's eat",    
      state: "En progreso"
    },
    {
      name:"Unit 4: My family and Friends",    
      state: "En progreso"
    },
    {
      name:"Unit 5: Places and Directions",    
      state: "Sin iniciar"
    },
    {
      name:"Unit 6: Work and Leisure",    
      state: "Sin iniciar"
    },
    {
      name:"Unit 7: Shopping and fashion",    
      state: "Sin iniciar"
    },
    {
      name: "Aditional Exercises",
      state: "Sin iniciar"
    }
  ]


  const [openContentStudyMaterial, setOpenContentStudyMaterial] =
    useState(false);
  const [activeItemId, setActiveItemId] = useState(1);

  const handleItemClick = (itemId) => {
    setActiveItemId(itemId);
    setOpen(false);
  }

  const menuItems = [
    {
      id: 1,
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 25 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.5 2.65576H6.5C5.96957 2.65576 5.46086 2.86648 5.08579 3.24155C4.71071 3.61662 4.5 4.12533 4.5 4.65576V20.6558C4.5 21.1862 4.71071 21.6949 5.08579 22.07C5.46086 22.445 5.96957 22.6558 6.5 22.6558H18.5C19.0304 22.6558 19.5391 22.445 19.9142 22.07C20.2893 21.6949 20.5 21.1862 20.5 20.6558V8.65576L14.5 2.65576Z"
            stroke={activeItemId === 1 ? "#164773" : "#8988AA"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 2.65576V8.65576H20.5"
            stroke={activeItemId === 1 ? "#164773" : "#8988AA"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 13.6558H8.5"
            stroke={activeItemId === 1 ? "#164773" : "#8988AA"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 17.6558H8.5"
            stroke={activeItemId === 1 ? "#164773" : "#8988AA"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 9.65576H9.5H8.5"
            stroke={activeItemId === 1 ? "#164773" : "#8988AA"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      text: "Material de estudio",
      to: "/homeStudent", // Define la ruta correspondiente
    },
    {
      id: 2,
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 21 21"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.3174 0.779785C12.9367 0.779785 11.8174 1.89907 11.8174 3.27978V18.2798C11.8174 19.6605 12.9367 20.7798 14.3174 20.7798H18.3174C19.6981 20.7798 20.8174 19.6605 20.8174 18.2798V3.27979C20.8174 1.89907 19.6981 0.779785 18.3174 0.779785H14.3174ZM13.8174 3.27978C13.8174 3.00364 14.0412 2.77979 14.3174 2.77979H18.3174C18.5935 2.77979 18.8174 3.00364 18.8174 3.27979V18.2798C18.8174 18.5559 18.5935 18.7798 18.3174 18.7798H14.3174C14.0412 18.7798 13.8174 18.5559 13.8174 18.2798V3.27978Z"
            fill={activeItemId === 2 ? "#164773" : "#8988AA"}
          />
          <path
            d="M3.31738 9.77979C1.93667 9.77979 0.817383 10.8991 0.817383 12.2798V18.2798C0.817383 19.6605 1.93667 20.7798 3.31738 20.7798H7.31738C8.69809 20.7798 9.81738 19.6605 9.81738 18.2798V12.2798C9.81738 10.8991 8.69809 9.77979 7.31738 9.77979H3.31738ZM2.81738 12.2798C2.81738 12.0036 3.04124 11.7798 3.31738 11.7798H7.31738C7.59352 11.7798 7.81738 12.0036 7.81738 12.2798V18.2798C7.81738 18.5559 7.59352 18.7798 7.31738 18.7798H3.31738C3.04124 18.7798 2.81738 18.5559 2.81738 18.2798V12.2798Z"
            fill={activeItemId === 2 ? "#164773" : "#8988AA"}
          />
        </svg>
      ),
      text: "Estadisticas",
      to: "/homeStudent/statistics",
    },
    {
      id: 3,
      icon: (
        <svg
          width="18"
          height="19"
          viewBox="0 0 20 21"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 8.07812C4 7.52584 4.44772 7.07812 5 7.07812H10C10.5523 7.07812 11 7.52584 11 8.07812C11 8.63041 10.5523 9.07812 10 9.07812H5C4.44772 9.07812 4 8.63041 4 8.07812Z"
            fill={activeItemId === 3 ? "#164773" : "#8988AA"}
          />
          <path
            d="M5 11.0781C4.44772 11.0781 4 11.5258 4 12.0781C4 12.6304 4.44772 13.0781 5 13.0781H14C14.5523 13.0781 15 12.6304 15 12.0781C15 11.5258 14.5523 11.0781 14 11.0781H5Z"
            fill={activeItemId === 3 ? "#164773" : "#8988AA"}
          />
          <path
            d="M0 10.0781C0 4.55528 4.47715 0.078125 10 0.078125C15.5228 0.078125 20 4.55528 20 10.0781C20 15.601 15.5228 20.0781 10 20.0781C9.16767 20.0781 8.35778 19.9762 7.58269 19.7837L2.03877 19.0908C0.840493 18.941 0.00772923 17.824 0.206258 16.6328L0.549146 14.5755C0.551132 14.5636 0.55138 14.5514 0.549881 14.5394L0.294382 12.4954C0.101903 11.7203 0 10.9104 0 10.0781ZM10 2.07812C5.58172 2.07812 2 5.65985 2 10.0781C2 10.7647 2.08625 11.4296 2.24801 12.0634L2.26355 12.1243L2.53444 14.2914C2.55992 14.4952 2.55571 14.7017 2.52193 14.9043L2.17905 16.9616C2.16737 17.0317 2.21635 17.0974 2.28684 17.1062L7.95384 17.8146L8.01474 17.8301C8.64849 17.9919 9.31345 18.0781 10 18.0781C14.4183 18.0781 18 14.4964 18 10.0781C18 5.65985 14.4183 2.07812 10 2.07812Z"
            fill={activeItemId === 3 ? "#164773" : "#8988AA"}
          />
        </svg>
      ),
      text: "Chat",
      to: "/homeStudent/chat", // Define la ruta correspondiente
    },
    {
      id: 4,
      icon: <TuneIcon sx={{ fontSize: "20px" }} />,
      text: "Ajustes",
      to: "/homeStudent/editProfile",
    }, // Define la ruta correspondiente
  ];

  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const lg = useMediaQuery(theme.breakpoints.up("md"))


  return (
    <Stack
      width={ lg ? "300px" :'100%'}
      position="fixed"
      height= "100vh"
      boxShadow="0px 0px 5px 0px rgba(0,0,0,0.5)"
      zIndex={5}
      bottom={0}
      backgroundColor="#F2F2F2"
      left={lg ? 0 : (open ? 0 : "-100%")}
      sx={{transition: "left 1s !important"}}
    >
      <Stack
        sx={{
          display: "flex",
          justifyContent: xs ? 'left': "center",
          alignItems: xs ? 'left': "center",
          width: "80%",
          marginTop: "40px",
          borderBottom: "1px solid lightgray",
          marginLeft: '30px',
          padding:'10px',
          marginTop: lg ? '50px' : '90px'
        }}
      >
        <img src={logo} alt="Logo" width="200px" />
        <Stack
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: xs ? 'left': "center",
            alignItems: xs ? 'left': "center",
            width: "100%",
            gap: "10px",
            marginTop: "15px",
            marginLeft:'20px'
          }}
        >
          <Typography variant="h6" color="primary" textAlign="center">
            Nombre del curso
          </Typography>
          <MenuOpenIcon sx={{ color: "lightgray", fontSize: "23px" }} />
        </Stack>
      </Stack>
      <Stack sx={{ paddingLeft: "40px", marginTop: "50px" }}>
        {menuItems.map((item) => (
          <>
            <Link to={item.to} key={item.id} style={{ textDecoration: "none" }}>
              <Stack
                onClick={() => handleItemClick(item.id)}
                color={activeItemId === item.id ? "#164773" : "#8988AA"}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "end",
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
                  variant="body2"
                  color="primary"
                  sx={{
                    marginLeft: "55px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "start",
                    gap: "8px",
                    cursor: "pointer",
                    fontSize: "13px"
                  }}
                  onClick={() =>
                    setOpenContentStudyMaterial(!openContentStudyMaterial)
                  }
                >
                  <img src={iconFrame} alt="" />
                  Contenido
                  {openContentStudyMaterial ? (
                    <KeyboardArrowDownIcon sx={{fontSize: "20px", position: "relative", left: "30px"}}/>
                  ) : (
                    <KeyboardArrowUpIcon sx={{fontSize: "20px", position: "relative", left: "30px"}}/>
                  )}
                </Typography>
                {openContentStudyMaterial && (
                  <Stack sx={{ marginLeft: "55px" }}>
                    {arrayAxample.map((item, index) => (
                      <Typography variant="p" key={index} sx={{fontSize: "12px", marginTop: "8px", color: "#8A99A6"}}>{item.name.split(":")[0]}</Typography>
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

export default CompLateralMenu;
