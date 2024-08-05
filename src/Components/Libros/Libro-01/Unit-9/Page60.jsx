import { Box, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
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
        width: "630px",
        height: "842px",
        border: "1px solid ",
      }}
    >
      <Box sx={{ ml: "40px", }}>
        <Stack
          sx={{
            display: "flex",
            flexDirection: "row",

            width: "650px",
            mt: "42px",
            alignItems: "center"
          }}
        >

          <ModalExercises />
          <Stack
            sx={{
              bgcolor: "#D9E8FF",
              borderRadius: "50px",
              width: "200px",
              height: "50px",
              m: "0px 20px",
              justifyContent: "center"
            }}
          >
            <Typography
              sx={{
                fontSize: "20px",
                m: "5px 25px",
                color: "#164773",
                fontWeight: 800,
              }}
            >
              6.- SPEAK UP!
            </Typography>
          </Stack>
        </Stack>
        <Typography sx={{ width: "560px", height: "43px", mt: "18px", fontWeight: 400, textAlign: "justify", fontSize: "12px", lineHeight: "14px" }}>
          You'll be using digital flashcards to talk about your past holiday
          experiences, practicing your English-speaking skills with your
          classmates. Get in pairs and answer the following questions!
        </Typography>

        <Stack sx={{ display: "flex", flexDirection: "row", mt: "16px" }}>
          <Stack>
            <img src={ImgFriends} style={{ width: "272px", height: "188px", marginRight: "8px", marginBottom: "16px" }} />
            <img src={ImgMountain} style={{ width: "272px", height: "188px", marginRight: "8px" }} />
          </Stack>
          <Stack>
            <img
              src={ImgFriends2} style={{ width: "272px", height: "188px", marginLeft: "8px", marginBottom: "16px" }} />
            <img src={ImgStreet} style={{ width: "272px", height: "188px", marginLeft: "8px" }} />
          </Stack>
        </Stack>
        <Stack sx={{ width: "362px", height: "172px", mt: "45px" }}>
          <Typography sx={{ fontWeight: 400, fontSize: "12px" }}>
            <strong>1.</strong>
            What can you see in the picture?
          </Typography>
          <Typography sx={{ mt: "20px", fontWeight: 400, fontSize: "12px" }}>
            <strong>2.</strong>
            Did you go somewhere like this?
          </Typography>
          <Typography sx={{ mt: "20px", fontWeight: 400, fontSize: "12px" }}>
            <strong>3.</strong>
            What do you like to do when it'[sunny/snowy]?
          </Typography>
          <Typography sx={{ mt: "20px", fontWeight: 400, fontSize: "12px" }}>
            <strong>4.</strong>
            Do you like [the beach/the city/camping]? Why?
          </Typography>
          <Typography sx={{ mt: "20px", fontWeight: 400, fontSize: "12px" }}>
            <strong>5.</strong>
            What do you wear when you go to a place like this?
          </Typography>
        </Stack>
      </Box>
      <Stack sx={{ m: "60px auto 5px" }}>
      <Box
        sx={{
          position: "absolute",
          bottom: "150px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>99</Typography>
      </Box>
      </Stack>



    </Stack>
  );
}
