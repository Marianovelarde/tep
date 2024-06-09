import { useState, useEffect, useRef } from "react";
import { Stack, Typography, useMediaQuery, Button, Box } from "@mui/material";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TuneIcon from "@mui/icons-material/Tune";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@emotion/react";

function CompAcordeonMenu() {
  const [openContentStudyMaterial, setOpenContentStudyMaterial] = useState(false);
  const [activeItemId, setActiveItemId] = useState(0);
  const navigate = useNavigate();
  const accordionRef = useRef(null);

  const handleItemClick = (itemId, to) => {
    setActiveItemId(itemId);
    setOpenContentStudyMaterial(false); 
    navigate(to);
  };

  const handleClickOutside = (event) => {
    if (accordionRef.current && !accordionRef.current.contains(event.target)) {
      setOpenContentStudyMaterial(false); 
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const menuItems = [
    {
      id: 1,
      icon: '',
      text: "Evaluaciones",
      to: "evaluaciones",
    },
    {
      id: 2,
      icon: '',
      text: "Cursos Virtuales",
      to: "cursos",
    },
    {
      id: 3,
      icon: '',
      text: "Libros",
      to: "contenido",
    },
    {
      id: 4,
      icon: <TuneIcon sx={{ fontSize: "20px" }} />,
      text: "Informes",
      // to: "informes",
    },
  ];

  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const lg = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <Stack sx={{}}>
      <Box
        sx={{
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          marginLeft: '35px',
          position: lg ? 'absolute' : '',
          zIndex: md ? 0 : 1000,
          marginTop: lg ? '-30px' : '-10px',
        }}
        ref={accordionRef} 
      >
        <Accordion
          sx={{ boxShadow: 'none', backgroundColor: lg ? 'transparent' : 'white' }}
          expanded={openContentStudyMaterial}
          onChange={() => setOpenContentStudyMaterial(!openContentStudyMaterial)}
        >
          <AccordionSummary
            aria-controls="panel1-content"
            id="panel1-header"
            sx={{
              display: 'flex',
              alignItems: 'center',
              padding: 0,
            }}
          >
            <Typography sx={{ color: md ? '#164773' : 'white', fontSize: md ? '16px' : '20px', marginLeft: '25px' }}>
              Académico
            </Typography>
            <ExpandMoreIcon sx={{ marginRight: 1, color: md ? '#164773' : 'white', marginLeft: '10px' }} />
          </AccordionSummary>
          <AccordionDetails sx={{ flexDirection: 'column', padding: '0px', maxWidth: '100%', backgroundColor: 'white' }}>
            {menuItems.map((item) => (
              <Button
                key={item.id}
                onClick={() => handleItemClick(item.id, item.to)}
                sx={{
                  display: 'block',
                  margin: '0px 5px 5px 0px',
                  backgroundColor: 'white',
                  color: 'black',
                  boxShadow: 'none',
                  width: '100%',
                  '&:hover': {
                    backgroundColor: '#E4E4F4',
                  },
                }}
              >
                <Typography component='p' sx={{ display: 'flex', alignItems: 'left', marginLeft: '5px', fontSize: 'Montserrat', fontWeight: '0' }}>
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
