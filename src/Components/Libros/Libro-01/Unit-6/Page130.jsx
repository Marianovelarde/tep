import { Box, Modal, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page130_1.jpeg";
import imagen2 from "../../../../assets/imgBookPages/page130_2.jpeg";
import imagen3 from "../../../../assets/imgBookPages/page130_3.jpeg";
import Sound from "../../../../Icons/Sound";

export default function Page130() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">
          12.- Speaking Activity: Share Daily Routines
        </h3>

        <p className="bold">• Discuss your daily routine with a partner.</p>

        <h3 className="blueTitleWBG">13.- Listening Exercise: A Typical Day</h3>

        <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <ModalExercises />
          <p className="bold">Listening Exercise: A Typical Day</p>
          <Sound />
        </Box>

        <p style={{ margin: "30px 0" }}>
          Listen to a daily schedule and note key activities.
        </p>

        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}
        >
          <img
            src={imagen1}
            alt=""
            style={{ width: "100%", height: "180px" }}
          />
          <img
            src={imagen2}
            alt=""
            style={{ width: "100%", height: "180px" }}
          />
          <Box
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <p>
              <span className="bold">1. </span>What time does the speaker
              usually wake up?
            </p>
            <p>
              <span className="bold">2. </span>Where does the speaker work?
            </p>
            <p>
              <span className="bold">3. </span>What does the speaker often do
              after work?
            </p>
            <p>
              <span className="bold">4. </span>What is the speaker's usual
              bedtime?
            </p>
          </Box>
          <img
            src={imagen3}
            alt=""
            style={{ width: "100%", height: "180px" }}
          />
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">68</p>
      </Box>
    </Stack>
  );
}
