import { Stack, Box } from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import imagen1 from "../../../../assets/ImgLibro1/Unit-9/ImgBus.png";
import imagen2 from "../../../../assets/ImgLibro1/Unit-9/ImgGroupWords.svg";

export default function Page148() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <ModalExercises />
          <h3 className="blueTitleWBG" style={{ width: "40%" }}>
            1.- Speak up!
          </h3>
        </Box>

        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "3fr 1fr",
            gap: "20px",
          }}
        >
          <Box>
            <p
              style={{
                fontWeight: "bold",
                marginBottom: "20px",
                width: "300px",
              }}
            >
              Get in pairs and identify as many means of transportation as
              possible!
            </p>
            <p>• What is the means of transportation that you use the most? </p>
            <p>• How do you get home?</p>
          </Box>

          <Box>
            <img
              src={imagen1}
              alt="autobuses"
              style={{ width: "100%", objectFit: "cover" }}
            />
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <ModalExercises />
          <h3 className="blueTitleWBG" style={{ width: "40%" }}>
            2.- Word Search
          </h3>
        </Box>

        <p style={{ marginBottom: "20px" }}>
          <span className="bold">Instructions: </span>
          Find the words from the vocabulary list in the grid below. Words can
          be vertical, horizontal, or diagonal.
        </p>

        <p>Circle each word you find.</p>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            marginTop: "50px",
          }}
        >
          <Box>
            <ul style={{ fontWeight: "semibold" }}>
              <li>Airplane</li>
              <li>Bus</li>
              <li>Train</li>
              <li>Taxi</li>
              <li>Bicycle</li>
              <li>Ship</li>
              <li>Scooter</li>
              <li>Subway</li>
              <li>Car</li>
              <li>Tram</li>
              <li>Helicopter</li>
              <li>Motorbike</li>
              <li>Ferry</li>
              <li>Yacht</li>
              <li>Balloon (Hot Air Balloon)</li>
              <li>Truck</li>
              <li>Van</li>
              <li>Sailboat</li>
              <li>Cable Car</li>
              <li>Hovercraft</li>
            </ul>
          </Box>
          <Box>
            <img src={imagen2} alt="" />
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">95</p>
      </Box>
    </Stack>
  );
}
