import { useState } from "react";
import { Stack, Typography, useMediaQuery, Button, Box } from "@mui/material";

import logo from "../../assets/imgLogin/LogoColor.png";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TuneIcon from "@mui/icons-material/Tune";

import { useTheme } from "@emotion/react";

function CompLateralMenuIphone() {
  const [openContentStudyMaterial, setOpenContentStudyMaterial] = useState(false);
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
        </svg>
      ),
      text: "Evaluaciones",
      to: "/homeStudent/evaluaciones",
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
        </svg>
      ),
      text: "Cursos Virtuales",
      to: "/homeStudent/cursosVirtuales",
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
        </svg>
      ),
      text: "Libros",
      to: "/homeStudent/libros",
    },
    {
      id: 4,
      icon: <TuneIcon sx={{ fontSize: "20px" }} />,
      text: "Informes",
      to: "/homeStudent/informes",
    },
  ];

  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const md = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <Stack
      width="100%"
      position="fixed"
      height={md ? "100vh" : "calc(100vh - 64px)"}
      boxShadow="0px 0px 5px 0px rgba(0,0,0,0.5)"
      zIndex={5}
      bottom={0}
      backgroundColor="white"
      top={xs ? "100px" : "64px"}
      left={md ? 0 : (open ? 0 : "-100%")}
      sx={{ transition: "left 1s !important", overflowX: 'hidden',boxShadow:'none' }}

    >
      <Stack
        sx={{
          display: "flex",
          justifyContent: "center",
          margin:'35px',
          width: "100%",
          marginTop: "30px",
          
        }}
      >
        <img src={logo} alt="Logo"  style={{width:'150px'}} />
        <Stack
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            gap: "10px",
            marginTop: "15px",
          }}
        >
        </Stack>
      </Stack>
      <Box sx={{
        width: '311px',
        height: '260px',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft:'35px',
      
      }}>
        <Accordion sx={{  boxShadow:'none'}}>
          <AccordionSummary
            
        
            aria-controls="panel1-content"
            id="panel1-header"
            sx={{
                display: 'flex',
                alignItems: 'center',
                padding: 0
              }}
          >
            <Typography sx={{color:'#164773',fontSize:'16px',marginLeft:'25px'}} > Académico</Typography>
              <ExpandMoreIcon sx={{ marginRight: 1, color: '#164773' ,marginLeft:'10px'}} />
           
          </AccordionSummary>
          <AccordionDetails sx={{ flexDirection: 'column',padding:'0px' }}>
            {menuItems.map((item) => (
              <Button key={item.id} onClick={() => handleItemClick(item.id)}
               sx={{display:'block', margin:'0px 5px 5px 0px',backgroundColor:'white',color:'black',boxShadow:'none',width:'100%','&:hover': {
                backgroundColor: '#E4E4F4', boxShadow:'none'
              },
               }}>
                <Typography component='p' sx={{display:'flex', alignItems:'left',marginLeft:'5px',fontSize:'moserrat',fontWeight:'0'}} >
                {item.text}
                </Typography>
              </Button>
            ))}
          </AccordionDetails>
        </Accordion>
      </Box>
    </Stack>
  );
};

export default CompLateralMenuIphone;
