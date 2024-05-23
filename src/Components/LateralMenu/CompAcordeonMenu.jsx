import { useState } from "react";
import { Stack, Typography, useMediaQuery, Button, Box, OutlinedInput } from "@mui/material";

import logo from "../../assets/imgLogin/LogoColor.png";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TuneIcon from "@mui/icons-material/Tune";

import { useTheme } from "@emotion/react";

function CompAcordeonMenu() {
  const [openContentStudyMaterial, setOpenContentStudyMaterial] = useState(false);
  const [activeItemId, setActiveItemId] = useState(1);

  const handleItemClick = (itemId) => {
    setActiveItemId(itemId);
    setOpen(false);
  }

  const menuItems = [
    {
      id: 1,
      icon:'' ,
      text: "Evaluaciones",
       to: "/homeStudent/evaluaciones",
    },
    {
      id: 2,
      icon:'' ,
      text: "Cursos Virtuales",
      // to: "/homeStudent/cursosVirtuales",
    },
    {
      id: 3,
      icon: '',
      text: "Libros",
      // to: "/homeStudent/libros",
    },
    {
      id: 4,
      icon: <TuneIcon sx={{ fontSize: "20px" }} />,
      text: "Informes",
      // to: "/homeStudent/informes",
    },
  ];

  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const md = useMediaQuery(theme.breakpoints.up("sm"));

  return (
    <Stack sx={{}} >
      <Box sx={{
        
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft:'35px',
        position:md ? 'absolute' : '',
        zIndex:xs ? 0 : 1000,

        marginTop:md ? '-30px' : '-10px',
       
      }}>
        <Accordion  sx={{  boxShadow:'none', backgroundColor:md ? 'transparent': ' white' }}>
          <AccordionSummary
            
        
            aria-controls="panel1-content"
            id="panel1-header"
            sx={{
                display: 'flex',
                alignItems: 'center',
                padding: 0,
              
              }}
          >
            <Typography sx={{color:xs ?'#164773' : 'white',fontSize: xs? '16px' : '20px',marginLeft:'25px'}} > Académico</Typography>
              <ExpandMoreIcon sx={{ marginRight: 1, color: xs ?'#164773' : 'white' ,marginLeft:'10px'}} />
           
          </AccordionSummary>
          <AccordionDetails sx={{ flexDirection: 'column',padding:'0px',maxWidth:'100%' }}>
            {menuItems.map((item) => (
              <Button key={item.id} onClick={() => handleItemClick(item.id)}
               sx={{display:'block', margin:'0px 5px 5px 0px',backgroundColor:'white',color:'black',boxShadow:'none',width:'100%','&:hover': {
                backgroundColor: '#E4E4F4',},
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

export default CompAcordeonMenu;
