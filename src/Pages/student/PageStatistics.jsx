import { useState } from "react";
import { Box, Pagination, Stack, Typography } from "@mui/material";
import CompCardActivitiesStudy from "../../Components/Cards/CompCardActivitiesStudent.jsx";
import CompCardGeneralStatistics from "../../Components/Cards/CompCardGeneralStatistics.jsx";
import CompTableExam from "../../Components/Tables/CompTableExam.jsx";

const PageStatistics = () => {
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <Stack
      sx={{
        background: "#EDEDED",
        padding: "50px",
        paddingTop: "150px",
        display: "flex",
        alignItems: "start",
        minHeight: "calc(100vh - 200px)",
      }}
    >
      <Typography variant="h5" sx={{ color: "#1F2633" }}>
        Mis estadisticas
      </Typography>
      <Typography
        variant="p"
        sx={{ color: "#484964", fontSize: "13px", marginTop: "15px" }}
      >
        Aquí podrás ver tu progreso en los materiales de estudio, tus exámenes y
        calificaciones
      </Typography>

      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "row",
          gap: "70px",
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
          {/* 868A90 */}
          <Stack
            sx={{
              width: "100%",
              borderBottom: "2px solid lightgray",
              paddingBottom: "10px",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "30px",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: activeTab === "tasks" ? "#164773" : "#1F2633",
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
                color: activeTab === "exams" ? "#164773" : "#1F2633",
                cursor: "pointer",
              }}
              onClick={() => setActiveTab("exams")}
            >
              Exámenes
            </Typography>
          </Stack>

          {activeTab === "tasks" && (
            <>
              <CompCardActivitiesStudy
                value={100}
                state="Terminada"
                date="12/06/2024"
                finish={true}
              />
              <CompCardActivitiesStudy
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

        <Stack >
          <CompCardGeneralStatistics />
        </Stack>
      </Box>
    </Stack>
  );
};

export default PageStatistics;
