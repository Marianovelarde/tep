import { Stack, Box, Typography } from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import imagen1 from "../../../../assets/ImgLibro1/Unit-3/ImgAji.png";
import imagen2 from "../../../../assets/ImgLibro1/Unit-3/ImgCine.png";
import imagen3 from "../../../../assets/ImgLibro1/Unit-3/ImgBall.png";
import imagen4 from "../../../../assets/ImgLibro1/Unit-3/ImgPC.png";
import imagen5 from "../../../../assets/ImgLibro1/Unit-3/ImgIceCream.png";
import imagen6 from "../../../../assets/ImgLibro1/Unit-3/ImgSnow.png";

export default function Page19() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <p className="bold" style={{ marginTop: "40px" }}>
          4. Practice Exercises:
        </p>

        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                margin: "20px 0",
              }}
            >
              <ModalExercises />
              <p style={{ fontWeight: "bold" }}>
                Write sentences expressing likes or dislikes:
              </p>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <p>
                <span className="bold">1. </span>I ________{" "}
                <span className="bold">(like/don't like) </span>spicy food.
              </p>
              <p>
                <span className="bold">2. </span>You ______{" "}
                <span className="bold">(like/don't like) </span>watching movies.
              </p>
              <p>
                <span className="bold">3. </span>We ________{" "}
                <span className="bold">(like/don't like) </span>playing soccer.{" "}
              </p>
              <p>
                <span className="bold">4. </span>They _____{" "}
                <span className="bold">(like/don't like) </span>studying at
                night.
              </p>
            </Box>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
            }}
          >
            <img
              src={imagen1}
              alt=""
              style={{ objectFit: "cover", width: "100%", height: "120px" }}
            />
            <img
              src={imagen2}
              alt=""
              style={{ objectFit: "cover", width: "100%", height: "120px" }}
            />
            <img
              src={imagen3}
              alt=""
              style={{ objectFit: "cover", width: "100%", height: "120px" }}
            />
            <img
              src={imagen4}
              alt=""
              style={{ objectFit: "cover", width: "100%", height: "120px" }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            margin: "20px 0 40px 0",
          }}
        >
          <ModalExercises />
          <p style={{ fontWeight: "bold", width: "300px" }}>
            Convert these sentences to negative or affirmative:
          </p>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr", gap: "30px" }}>
          <Box sx={{ display: "flex", gap: "30px" }}>
            <img
              src={imagen5}
              alt=""
              style={{ objectFit: "cover", width: "80%", margin: "0 auto" }}
            />
            <Box>
              <p style={{ marginBottom: "30px" }}>
                <span className="bold">1. </span>I don't like ice cream.
                <br />
                (Change to like)
              </p>
              <svg
                width="280"
                height="70"
                viewBox="0 0 280 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line
                  x1="2.18557e-08"
                  y1="0.75"
                  x2="280"
                  y2="0.750024"
                  stroke="black"
                  stroke-width="0.5"
                />
                <line
                  x1="2.18557e-08"
                  y1="23.75"
                  x2="280"
                  y2="23.75"
                  stroke="black"
                  stroke-width="0.5"
                />
                <line
                  x1="2.18557e-08"
                  y1="46.75"
                  x2="280"
                  y2="46.75"
                  stroke="black"
                  stroke-width="0.5"
                />
                <line
                  x1="2.18557e-08"
                  y1="69.75"
                  x2="280"
                  y2="69.75"
                  stroke="black"
                  stroke-width="0.5"
                />
              </svg>
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: "30px" }}>
            <img
              src={imagen6}
              alt=""
              style={{ objectFit: "cover", width: "80%", margin: "0 auto" }}
            />
            <Box>
              <p style={{ marginBottom: "30px" }}>
                <span className="bold">2. </span>They like winter.
                <br />
                (Change to don't like)
              </p>
              <svg
                width="280"
                height="70"
                viewBox="0 0 280 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line
                  x1="2.18557e-08"
                  y1="0.75"
                  x2="280"
                  y2="0.750024"
                  stroke="black"
                  stroke-width="0.5"
                />
                <line
                  x1="2.18557e-08"
                  y1="23.75"
                  x2="280"
                  y2="23.75"
                  stroke="black"
                  stroke-width="0.5"
                />
                <line
                  x1="2.18557e-08"
                  y1="46.75"
                  x2="280"
                  y2="46.75"
                  stroke="black"
                  stroke-width="0.5"
                />
                <line
                  x1="2.18557e-08"
                  y1="69.75"
                  x2="280"
                  y2="69.75"
                  stroke="black"
                  stroke-width="0.5"
                />
              </svg>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">26</p>
      </Box>
    </Stack>
  );
}
