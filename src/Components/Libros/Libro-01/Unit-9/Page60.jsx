import { Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import ImgFriends from "../../../../assets/ImgLibro1/Unit-9/ImgFriends.png";
import ImgFriends2 from "../../../../assets/ImgLibro1/Unit-9/ImgFriends2.png";
import ImgMountain from "../../../../assets/ImgLibro1/Unit-9/ImgMountain.png";
import ImgStreet from "../../../../assets/ImgLibro1/Unit-9/ImgStreet.png";

export default function Page60() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Stack
      sx={{
        m: "20px auto",
        minWidth: "900px",
        border: "1px solid lightgray",
        p: "35px 0px 5px",
        maxWidth: md ? "100%" : "1400px",
      }}
    >
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          ml: "40px",
          width: "650px",
        }}
      >
        <ModalExercises />

        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "350px",
            height: "50px",
            p: "10px",
            m: "0px 20px",
          }}
        >
          <Typography
            sx={{
              fontSize: "25px",
              m: "5px 25px",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            6.- SPEAK UP1
          </Typography>
        </Stack>
      </Stack>
      <Typography sx={{ width: "800px", m: "25px 40px", fontWeight: 400 }}>
        You'll be using digital flashcards to talk about your past holiday
        experiences, practicing your English-speaking skills with your
        classmates. Get in pairs and answer the following questions!
      </Typography>

      <Stack sx={{ display: "flex", flexDirection: "row", m: "20px auto" }}>
        <Stack>
          <img src={ImgFriends} style={{ width: "400px", margin: "5px 7px" }} />
          <img
            src={ImgMountain}
            style={{ width: "400px", margin: "5px 7px" }}
          />
        </Stack>
        <Stack>
          <img
            src={ImgFriends2}
            style={{ width: "400px", margin: "5px 7px" }}
          />
          <img src={ImgStreet} style={{ width: "400px", margin: "5px 7px" }} />
        </Stack>
      </Stack>
      <Stack sx={{ m: "10px 60px" }}>
        <Typography sx={{ mt: "20px", fontWeight: 400 }}>
          <strong>1.</strong>
          What can you see in the picture?
        </Typography>
        <Typography sx={{ mt: "20px", fontWeight: 400 }}>
          <strong>2.</strong>
          Did you go somewhere like this?
        </Typography>
        <Typography sx={{ mt: "20px", fontWeight: 400 }}>
          <strong>3.</strong>
          What do you like to do when it'[sunny/snowy]?
        </Typography>
        <Typography sx={{ mt: "20px", fontWeight: 400 }}>
          <strong>4.</strong>
          Do you like [the beach/the city/camping]? Why?
        </Typography>
        <Typography sx={{ mt: "20px", fontWeight: 400 }}>
          <strong>5.</strong>
          What do you wear when you go to a place like this?
        </Typography>
      </Stack>

      <Stack sx={{ m: "50px auto 10px" }}>
        <Typography sx={{ fontWeight: 700 }}>99</Typography>
      </Stack>
    </Stack>
  );
}
