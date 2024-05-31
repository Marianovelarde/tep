import { useState } from "react";
import { Box, Pagination, Stack, Typography } from "@mui/material";
<<<<<<< HEAD

import CompTableExam from "../../Components/Tables/CompTableExam.jsx";
 import CompCardActivitiesStudent from "../../Components/Cards/CompCardActivitiesStudent.jsx";
=======
import CompTableExam from "../../components/Tables/CompTableExam.jsx";
import CompCardActivitiesStudent from "../../components/Cards/CompCardActivitiesStudent.jsx";
>>>>>>> origin/development-guido

const PageStatistics = () => {
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <Stack
      sx={{
        background: "#EDEDED",
        padding: { xs: "20px", sm: "30px", md: "50px" },
        paddingTop: { xs: "100px", sm: "120px", md: "150px" },
        display: "flex",
        alignItems: "start",
        minHeight: "calc(100vh - 200px)",
      }}
    >
      <Typography variant="h5" sx={{ color: "#1F2633" }}>
        Mis estadísticas
      </Typography>
      <Typography
        variant="body1"
        sx={{ color: "#484964", fontSize: { xs: "12px", sm: "13px" }, marginTop: "15px" }}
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
        <Stack
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "30px",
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
                  marginTop: "30px",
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
      </Box>
    </Stack>
  );
};

export default PageStatistics;
