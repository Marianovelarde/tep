import { Box, Stack } from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import imagen1 from "../../../../assets/ImgLibro1/Unit-3/ImgFridge.png";
import imagen2 from "../../../../assets/ImgLibro1/Unit-3/ImgCouple.png";

export default function Page92() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWithoutBG" style={{ textAlign: "center" }}>
          Food in the Fridge
        </h3>

        <h3 className="blueTitleWBG">
          1.- Vocabulary Exercise: Match Food with Quantities
        </h3>

        <Box sx={{ display: "flex", gap: "10px" }}>
          <ModalExercises />
          <p style={{ marginBottom: "30px", fontWeight: "bold" }}>
            Look at the following picture. What do you see in the fridge? Check
            the correct answers:
          </p>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}></Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">23</p>
      </Box>
    </Stack>
  );
}
