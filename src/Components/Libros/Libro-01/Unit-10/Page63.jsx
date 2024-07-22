import { Stack, Typography, Box } from "@mui/material";
import React from "react";
import ImgLiving from "../../../../assets/ImgLibro1/Unit-10/ImgLiving.png";

export default function Page63() {
  const texts = [
    {
      index: "1",
      text: "Describe the living room. What furniture can you see? What colors are used in the room?",
    },
    {
      index: "2",
      text: "How do you think the view from the window might look? What clues can you see in the image?",
    },
    { index: "3", text: "What activities can you do in this living room?" },
    {
      index: "4",
      text: "Imagine cooking in the kitchen. What kitchen appliances can you identify?",
    },
    {
      index: "5",
      text: "How does this apartment make you feel? Why do you think that is?",
    },
    {
      index: "6",
      text: "Compare this modern apartment to your own living space. What are the similarities and differences?",
    },
  ];

  return (
    <Stack
      sx={{

        width: "630px",
        height: "842px",
        border: "1px solid ",
      }}
    >
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          ml: "40px",
          mt: "43px",
        }}
      >
        <Stack sx={{ m: "auto 0px" }}></Stack>

        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "232px",
            height: "41px",
            p: "10px",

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
      <Stack sx={{ m: "32px 0px 0px 34px" }}>
        <img src={ImgLiving} alt="img" style={{ width: "563px", height: "375" }} />
      </Stack>

      <Stack sx={{ m: "0px auto", width: "90%" }}>
        {texts.map((item) => (
          <Typography
            key={item.index}
            sx={{ fontWeight: 500, mt: "12px", fontSize: "12px" }}
          >
            <strong>{item.index}.</strong> {item.text}
          </Typography>
        ))}
      </Stack>
      <Stack sx={{ m: "60px auto 5px" }}>
      <Box
        sx={{
          textAlign: "center",
          position: "absolute",
          bottom: "148px",
          alignItems:"center",
          left:"539px"

        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>103</Typography>
      </Box>
      </Stack>
    </Stack>
  );
}