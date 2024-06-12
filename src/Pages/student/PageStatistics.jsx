import { useState } from "react";
import { Box, Pagination, Stack, Typography, CircularProgress, LinearProgress } from "@mui/material";
import CompTableExam from "../../Components/Tables/CompTableExam.jsx";
import CompCardActivitiesStudent from "../../Components/Cards/CompCardActivitiesStudent.jsx";

const PageStatistics = () => {
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <Stack
      sx={{
        background: "#EDEDED",
        padding: { xs: "20px", sm: "30px", md: "50px" },
        paddingTop: { xs: "100px", sm: "120px" },
        display: "flex",
        alignItems: "start",
        minHeight: "calc(100vh - 200px)",
        marginTop: "30px"
      }}
    >
      <Typography
        variant="h5"
        sx={{
          color: "#1F2633",
          fontFamily: "Inter",
          fontSize: "30px",
          fontWeight: 700,
          lineHeight: "48px",
          textAlign: "left",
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
            justifyContent: "space-between",
            gap: "30px",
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
                <Pagination count={10} />
              </Stack>
            </>
          )}
        </Stack>

        {/* General Statistics Section */}
        {activeTab === "tasks" && (
          <Box
            sx={{
              flex: { xs: "0 0 100%", md: "0 0 30%" },
              background: "#F2F2F2", // Updated to match the background color in the provided image
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
              order: { xs: 1, md: 2 },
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
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: "20px",
                position: "relative",
              }}
            >
              <CircularProgress
                variant="determinate"
                value={10}
                size={298.21}
                thickness={4}
                sx={{ color: "#46BD84" }}
              />
              <Typography
                variant="caption"
                component="div"
                color="textSecondary"
                sx={{
                  position: "absolute",
                  fontSize: "20px",
                  fontWeight: "bold",
                  color: "#46BD84",
                }}
              >
                Unit 1
              </Typography>
            </Box>
            <Box sx={{ marginTop: "20px" }}>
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
              <Typography variant="body2" sx={{ color: "#484964", marginTop: "10px" }}>
                10%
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
              <Typography variant="body2" sx={{ color: "#484964", marginTop: "10px" }}>
                90%
              </Typography>
            </Box>
          </Box>
        )}
      </Box>
    </Stack>
  );
};

export default PageStatistics;
