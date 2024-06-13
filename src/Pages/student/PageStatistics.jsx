import { useState } from "react";
import { Box, Pagination, Stack, Typography, CircularProgress, LinearProgress, useMediaQuery, useTheme } from "@mui/material";
import CompTableExam from "../../Components/Tables/CompTableExam.jsx";
import CompCardActivitiesStudent from "../../Components/Cards/CompCardActivitiesStudent.jsx";

const PageStatistics = () => {
  const [activeTab, setActiveTab] = useState("tasks");

  const theme =useTheme();
  const lg = useMediaQuery(theme.breakpoints.up('lg'))

  return (
    <Stack
      sx={{
        background: "#EDEDED",
        padding: { xs: "20px", sm: "30px", md: "50px" },
        paddingTop: { xs: "100px", sm: "120px" },
        display: "flex",
        alignItems: "start",
        minHeight: "calc(100vh)",
       
      }}
    >
      <Stack sx={{ml:'30px'}}>

      <Typography
        variant="h5"
        sx={{
          color: "#1F2633",
          fontFamily: "Inter",
          fontSize: "30px",
          fontWeight: 700,
          lineHeight: "48px",
          textAlign: "left",
          mt:'40px',
        }}
      >
        Mis estadísticas
      </Typography>
      <Typography
        variant="body1"
        sx={{ color: "#484964", fontSize: { xs: "16px", sm: "16px" }, marginTop: "15px" }}
      >
        Aquí podrás ver tu progreso en los materiales de estudio, tus exámenes y calificaciones
      </Typography>

          </Stack>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: "20px", md: "70px" },
          marginTop: "50px",
        }}
      >
        {/* Tasks and Exams Section */}
        <Stack
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
          
            gap: "60px",
            order: { xs: 2, md: 1 },
          }}
        >
          <Stack
            sx={{
              width: "100%",
              borderBottom: "2px solid lightgray",
              paddingBottom: "10px",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "30px",
              flexWrap: "wrap",
              justifyContent: { xs: "center", md: "flex-start" },
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: activeTab === "tasks" ? "#164773" : "#868A90",
                cursor: "pointer",
              }}
              onClick={() => setActiveTab("tasks")}
            >
              Tareas terminadas
            </Typography>
            <Stack
              sx={{
                backgroundColor: "lightgray",
                width: "2px",
                height: "30px",
              }}
            ></Stack>
            <Typography
              variant="h6"
              sx={{
                color: activeTab === "exams" ? "#164773" : "#868A90",
                cursor: "pointer",
              }}
              onClick={() => setActiveTab("exams")}
            >
              Exámenes
            </Typography>
          </Stack>

          
          {activeTab === "tasks" && (
            <>
            

              <CompCardActivitiesStudent
                value={100}
                state="Terminada"
                date="12/06/2024"
                finish={true}
              />
              <CompCardActivitiesStudent
                value={100}
                state="Terminada"
                date="12/08/2024"
                finish={true}
              />

              <Stack
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                }}
              >
                <Pagination count={10} />
              </Stack>
                
          </>
          )}
        

          {activeTab === "exams" && (
            <>
              <CompTableExam />

              <Stack
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  marginTop: "30px",
                }}
              >
              <Pagination count={10} marginTop={10}/>
              </Stack>
            </>
          )}
        </Stack>

        {/* General Statistics Section */}
        {activeTab === "tasks" && (
          <Box
            sx={{
            
              maxWidth:'385px',
              height:lg ? '750px' : '650px',
              flex: { xs: "0 0 100%", md: "0 0 30%" },
              background: "#FFFFFF", 
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
              order: { xs: 1, md: 2 },
              mt: lg ? -10 : 1,
              width:lg ? '380px' : '90%',
              m:'0px auto'
              
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: "#1F2633",
                fontFamily: "Inter",
                fontSize: "25px",
                fontWeight: 700,
                lineHeight: "48px",
                textAlign: "center",
                opacity: "50%",
              }}
            >
              Estadística general
            </Typography>
            <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '20px',
        position: 'relative',
       
      }}
    >
      {/* Fondo gris */}
      <CircularProgress
        variant="determinate"
        value={100}
        size={298.21}
        thickness={4}
        sx={{ color: '#E0E0E0', position: 'absolute' }}
      />
      <CircularProgress
        variant="determinate"
        value={10}
        size={298.21}
        thickness={4}
        sx={{ color: '#46BD84' }}
      />
      <Typography
        variant="caption"
        component="div"
        color="textSecondary"
        sx={{
          position: 'absolute',
          fontSize: lg ? '30px' : '20px',
          fontWeight: 800,
          color: '#46BD84',
        }}
      >
        Unit 1
      </Typography>
    </Box>
            <Box sx={{ marginTop: "40px" }}>
              <Stack  sx={{display:'flex',flexDirection:'row'}}>
              <Typography variant="body2" sx={{ color: "#484964", marginTop: "10px" }}>
                10%
              </Typography>
              <Stack alignItems="center" spacing={2}>
                <Typography variant="body2" sx={{ color: "#484964" }}>
                  Contenido realizado con éxito:
                </Typography>
                <Box sx={{ width: "315px", height: "8px", position: "relative" }}>
                  <LinearProgress
                    variant="determinate"
                    value={10}
                    sx={{
                      height: "8px",
                      borderRadius: "4px 0px 0px 0px",
                      backgroundColor: "#D7D7D7",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: "#4CAF50",
                        },
                        }}
                        />
                </Box>
              </Stack>
             
                  </Stack>
                  <Stack  sx={{display:'flex',flexDirection:'row',mt:'35px'}}>

              <Typography variant="body2" sx={{ color: "#484964", marginTop: "10px" }}>
                90%
              </Typography>

              <Stack alignItems="center" spacing={2} sx={{ marginTop: "20px" }}>
                <Typography variant="body2" sx={{ color: "#484964" }}>
                  Contenido pendiente:
                </Typography>
                <Box sx={{ width: "315px", height: "8px", position: "relative" }}>
                  <LinearProgress
                    variant="determinate"
                    value={90}
                    sx={{
                      height: "8px",
                      borderRadius: "4px 0px 0px 0px",
                      backgroundColor: "#D7D7D7",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: "#0000",
                      },
                    }}
                  />
                </Box>
              </Stack>
                  </Stack>
            </Box>
          </Box>
        )}
      </Box>
    </Stack>
  );
};

export default PageStatistics;
