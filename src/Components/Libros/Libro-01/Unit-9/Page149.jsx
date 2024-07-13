import { Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import ImgSun from "../../../../assets/ImgLibro1/Unit-9/ImgSun.png";
import ImgCity from "../../../../assets/ImgLibro1/Unit-9/ImgCity.png";
import ModalExercises from "../../../ModalExercises/ModalExercises";

export default function Page149() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Stack
      sx={{
        m: "20px auto",
        minWidth: "1000px",
        border: "1px solid lightgray",
        p: "35px 0px 5px",
        maxWidth: md ? "100%" : "1800px",
      }}
    >
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
        }}
      >
        <Stack sx={{ mt: "20px" }}>
          <Typography>3. Wednesday - Olivia in Oklahoma: </Typography>
          <Typography
            sx={{
              width: "380px",
              fontSize: "16px",
              fontWeight: 400,
              mt: "5px",
            }}
          >
            {" "}
            The weather was surprisingly hot for this time of year, and not a
            cloud in sight. The sunny skies made it a perfect day for a picnic,
            but the windy conditions posed a challenge for outdoor activities.
          </Typography>

          <Typography sx={{ mt: "40px" }}>
            4. Thursday - Ethan in Edinburgh:{" "}
          </Typography>
          <Typography
            sx={{
              width: "380px",
              fontSize: "16px",
              fontWeight: 400,
              mt: "5px",
            }}
          >
            A thick foggy haze engulfed the city in the early hours. As the day
            progressed, the fog lifted, revealing a stormy sky. By afternoon,
            thunder could be heard in the distance as lightning streaked across
            the sky.
          </Typography>
        </Stack>
        <Stack>
          <img src={ImgSun} alt="" style={{ width: "350px" }} />
          <img
            src={ImgCity}
            alt=""
            style={{ width: "350px", marginTop: "30px" }}
          />
        </Stack>
      </Stack>

      <Stack
        sx={{ display: "flex", flexDirection: "row", m: "90px 50px 40px" }}
      >
        <ModalExercises />
        <Typography sx={{ m: "auto 25px" }}>
          {" "}
          Activity 1: True or False
        </Typography>
      </Stack>
      <Stack sx={{ m: "0px 70px" }}>
        <Typography sx={{ fontWeight: 500 }}>
          Decide if the following statements are true or false based on the
          reading.
        </Typography>

        <Typography sx={{ fontWeight: 400, mt: "40px", width: "460px" }}>
          <strong>A.</strong> Maria experienced a warm and sunny day in Moscow.{" "}
          <strong> (True/False)</strong>{" "}
        </Typography>
        <Typography sx={{ fontWeight: 400, mt: "40px", width: "460px" }}>
          <strong>B.</strong> David mentioned that the weather was hot and dry
          in Dublin. <strong> (True/False)</strong>{" "}
        </Typography>

        <Typography sx={{ fontWeight: 400, mt: "40px", width: "460px" }}>
          <strong>C.</strong>Olivia enjoyed a mild and cloudy day suitable for
          outdoor activities. <strong> (True/False)</strong>{" "}
        </Typography>
        <Typography sx={{ fontWeight: 400, mt: "40px", width: "460px" }}>
          <strong>D.</strong> Ethan witnessed both foggy and stormy weather
          conditions in Edinburgh. <strong> (True/False)</strong>{" "}
        </Typography>
      </Stack>

      <Stack sx={{ m: "65px auto 5px" }}>
        <Typography sx={{ fontWeight: 700 }}>97</Typography>
      </Stack>
    </Stack>
  );
}
