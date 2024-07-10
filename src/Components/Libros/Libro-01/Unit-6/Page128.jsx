import { Box, Modal, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import Sound from "../../../../Icons/Sound";
import imagen1 from "../../../../assets/imgBookPages/page128_1.png";

export default function Page128() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <Box
            sx={{
              backgroundColor: "#D9E8FF",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <p className="bold" style={{ marginBottom: "10px" }}>
              7. Nurse
            </p>
            <Box sx={{ marginLeft: "15px" }}>
              <p>
                • Duties: Providing patient care, assisting doctors,
                administering medication.
              </p>
              <p>• Skills: Medical knowledge, compassion, resilience.</p>
              <p>• Importance: Supporting health care and patient recover</p>
            </Box>
          </Box>

          <Box
            sx={{
              backgroundColor: "#D9E8FF",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <p className="bold" style={{ marginBottom: "10px" }}>
              8. Police Officer
            </p>
            <Box sx={{ marginLeft: "15px" }}>
              <p>
                • Duties: Enforcing laws, ensuring public safety, investigating
                crimes.
              </p>
              <p>• Skills: Law knowledge, physical fitness, decision-making.</p>
              <p>• Importance: Maintaining law and order.</p>
            </Box>
          </Box>
        </Box>
        <h3 className="blueTitleWBG">9.- Listening Exercise: Job Routines</h3>

        <Box
          sx={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            margin: "30px 0 60px 0",
          }}
        >
          <ModalExercises />
          <p>Listen to descriptions of jobs and identify the job title.</p>
          <Sound />
        </Box>

        <h3 className="blueTitleWBG">10.- Vocabulary Exercise: Action Verbs</h3>
        <p style={{ fontWeight: "600" }}>
          Talk about Daily Routines and Habits
        </p>

        <Box
          sx={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            marginTop: "20px",
            fontWeight: "bold",
          }}
        >
          <ModalExercises />
          <p>Match the verbs with the pictures</p>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            marginTop: "40px",
          }}
        >
          <Box>
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                marginLeft: "38px",
                marginTop: "30px",
              }}
            >
              <li>
                <span className="bold">1. </span>Eat
              </li>
              <li>
                <span className="bold">2. </span>Run
              </li>
              <li>
                <span className="bold">3. </span>Read
              </li>
              <li>
                <span className="bold">4. </span>Write
              </li>
              <li>
                <span className="bold">5. </span>Jump
              </li>
              <li>
                <span className="bold">6. </span>Swim
              </li>
              <li>
                <span className="bold">7. </span>Sit
              </li>
              <li>
                <span className="bold">8. </span>Stand
              </li>
              <li>
                <span className="bold">9. </span>Sleep
              </li>
              <li>
                <span className="bold">10. </span>Dance
              </li>
            </ul>
          </Box>
          <Box>
            <img src={imagen1} alt="" style={{ width: "100%" }} />
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">66</p>
      </Box>
    </Stack>
  );
}
