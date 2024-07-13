import { Stack, Typography } from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import ImgLiving from "../../../../assets/ImgLibro1/Unit-10/ImgLiving.png";

export default function Page63() {
  const texts = [
    {
      index: "1",
      text: "Describe the living room. What furniture can you see? What colors are used in the room? ",
    },
    {
      index: "2",
      text: "How do you think the view from the window might look? What clues can you see in the  image?",
    },
    { index: "3", text: "What activities can you do in this living room? " },
    {
      index: "4",
      text: " Imagine cooking in the kitchen. What kitchen appliances can you identify? ",
    },
    {
      index: "5",
      text: "How does this apartment make you feel? Why do you think that is?  ",
    },
    {
      index: "6",
      text: ". Compare this modern apartment to your own living space. What are the similarities and  differences? ",
    },
  ];

  return (
    <Stack
      sx={{
        m: "20px auto",
        minWidth: "900px",
        border: "1px solid lightgray",
        p: "35px 0px 5px",
        maxWidth: "1400px",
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
        <Stack sx={{ m: "auto 0px" }}></Stack>

        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "320px",
            height: "50px",
            p: "10px",
            m: "0px 20px",
          }}
        >
          <Typography
            sx={{
              fontSize: "25px",
              m: "auto",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            4.- SPEAK UP!
          </Typography>
        </Stack>
      </Stack>
      <Stack sx={{ m: "45px 45px 20px" }}>
        <img src={ImgLiving} alt="img" style={{ width: "100%" }} />
      </Stack>
      \
      <Stack sx={{ m: "0px auto", width: "90%" }}>
        {texts.map((item) => (
          <Typography
            key={item.index}
            sx={{ fontWeight: 500, mt: "15px", fontSize: "16px" }}
          >
            <strong>{item.index}.</strong> {item.text}
          </Typography>
        ))}
      </Stack>
      <Stack sx={{ m: "60px auto 5px" }}>
        <Typography sx={{ fontWeight: 700 }}>103</Typography>
      </Stack>
    </Stack>
  );
}
