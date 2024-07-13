import { Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import ImgBus from "../../../../assets/ImgLibro1/Unit-9/ImgBus.png";
import ImgGroupWords from "../../../../assets/ImgLibro1/Unit-9/ImgGroupWords.svg";

export default function Page148() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));

  const word = [
    "airplane",
    "Bus",
    "car",
    "train",
    "Bicycle",
    "Ship",
    "Scooter",
    "Motorcycle",
    "SubWay",
    "Tram",
    "Taxi",
    "Helicopter",
    "Motorbike",
    "Ferry",
    "Yatch",
    "Balloon (Hot Air Balloon)",
    " Truck",
    "Van",
    "Sailboat",
    "Boat",
    "Cable Car",
    "Hovercraft",
  ];

  return (
    <Stack
      sx={{
        m: "35px auto",
        minWidth: "1000px",
        border: "1px solid lightgray",
        p: "35px 0px 5px",
        maxWidth: md ? "100%" : "1800px",
      }}
    >
      <Stack sx={{ display: "flex", flexDirection: "row", ml: "40px" }}>
        <ModalExercises />
        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "500px",
            height: "50px",
            p: "10px",
            m: "0px 20px",
          }}
        >
          <Typography
            sx={{
              fontSize: "25px",
              m: "5px 10px",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            1.- SPEAK UP!
          </Typography>
        </Stack>
      </Stack>
      <Stack sx={{ display: "flex", flexDirection: "row", m: "40px 40px" }}>
        <Stack>
          <Typography sx={{ width: "410px", fontSize: "18px", ml: "20px" }}>
            Get in pairs and identify as many means of transportation as
            possible!{" "}
          </Typography>
          <Typography sx={{ fontWeight: 400, m: "40px 0px 0px 30px" }}>
            • What is the means of transportation that you use the most?{" "}
          </Typography>
          <Typography sx={{ fontWeight: 400, m: "15px 0px 0px 30px" }}>
            • How do you get home?
          </Typography>
        </Stack>
        <Stack sx={{ ml: "130px" }}>
          <img src={ImgBus} alt="foto" style={{ width: "200px" }} />
        </Stack>
      </Stack>
      <Stack sx={{ display: "flex", flexDirection: "row", ml: "40px" }}>
        <ModalExercises />
        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "500px",
            height: "50px",
            p: "10px",
            m: "0px 20px",
          }}
        >
          <Typography
            sx={{
              fontSize: "25px",
              m: "5px 10px",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            2.- WORD SEARCH
          </Typography>
        </Stack>
      </Stack>
      <Stack sx={{ width: "620px", m: "30px 0 30px 60px" }}>
        <Typography sx={{ fontWeight: 500, fontSize: "16px" }}>
          <strong>Instructions:</strong> Find the words from the vocabulary list
          in the grid below. Words can be vertical, horizontal, or diagonal.{" "}
        </Typography>
        <Typography sx={{ fontWeight: 500, fontSize: "16px", mt: "25px" }}>
          Circle each word you find.
        </Typography>
      </Stack>

      <Stack sx={{ display: "flex", flexDirection: "row", m: "auto" }}>
        <Stack sx={{ m: "30px 80px 0 -80px" }}>
          {word.map((item, index) => (
            <Typography key={index} sx={{ fontWeight: 700 }}>
              {item}
            </Typography>
          ))}
        </Stack>
        <Stack>
          <img src={ImgGroupWords} alt="foto" style={{ width: "450px" }} />
        </Stack>
      </Stack>
      <Stack sx={{ m: "120px auto 5px" }}>
        <Typography sx={{ fontWeight: 700 }}>95</Typography>
      </Stack>
    </Stack>
  );
}
