import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page125_1.jpeg";
import imagen2 from "../../../../assets/imgBookPages/page125_2.jpeg";
import imagen3 from "../../../../assets/imgBookPages/page125_3.jpeg";
import imagen4 from "../../../../assets/imgBookPages/page125_4.jpeg";
import imagen5 from "../../../../assets/imgBookPages/page125_5.jpeg";
import imagen6 from "../../../../assets/imgBookPages/page125_6.jpeg";

export default function Page125() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3
          className="blueTitleWBG"
          style={{ display: "inline-block", padding: "10px 30px" }}
        >
          4.- Practice Exercises:
        </h3>

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <Box>
            <Box>
              <Box sx={{ display: "flex", gap: "10px" }}>
                <ModalExercises />
                <p>
                  Write sentences in the present simple about different jobs:
                </p>
              </Box>
              <p>
                <span className="bold">1. </span>A teacher ___ (teach) students.
              </p>
              <p>
                <span className="bold">2. </span>A chef ___ (cook) food in a
                restaurant.
              </p>
            </Box>
            <Box>
              <Box></Box>
            </Box>
            <Box>
              <Box></Box>
            </Box>
          </Box>
          <Box></Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">63</p>
      </Box>
    </Stack>
  );
}
