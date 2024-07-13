import { Stack, Typography } from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import Img6501 from "../../../../assets/ImgLibro1/Unit-10/Img6501.png";
import Img6502 from "../../../../assets/ImgLibro1/Unit-10/Img6502.png";
import Img6503 from "../../../../assets/ImgLibro1/Unit-10/Img6503.png";
import Img6504 from "../../../../assets/ImgLibro1/Unit-10/Img6504.png";

export default function Pge65() {
  const texts = [
    { index: "1", text: "Tom has a big table in his kitchen " },
    { index: "2", text: "Tom loves cooking in his kitchen.  " },
    { index: "3", text: " Sarah has one bedside table in her bedroom.  " },
    { index: "4", text: " Sarah has a desk for studying in her bedroom. " },
    { index: "5", text: " Alex has a TV in the living room.  " },
    { index: "6", text: "Alex has a piano in the living room.  " },
    { index: "7", text: "Lisa's bathroom does not have a shower. " },
    {
      index: "8",
      text: "There is a mirror above the sink in Lisa's bathroom. ",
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
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          width: "320px",
          height: "50px",
          p: "10px",
          m: "0px 55px",
        }}
      >
        <Typography
          sx={{
            fontSize: "25px",
            m: "auto 40px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
          6.- LISTENING
        </Typography>
      </Stack>
      <Stack sx={{ display: "flex", flexDirection: "row", m: "40px" }}>
        <ModalExercises />
        <Typography sx={{ m: "auto 20px" }}>
          Based on the listening please mark true or false
        </Typography>
      </Stack>
      <Stack sx={{ ml: "55px" }}>
        {texts.map((item, index) => (
          <Typography key={index} sx={{ fontWeight: 400, m: "12px" }}>
            {" "}
            <strong>{item.index}.</strong> {item.text}
          </Typography>
        ))}
      </Stack>

      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "25px",
          width: "630px",
          height: "80px",
          p: "10px",
          m: "30px 55px",
        }}
      >
        <Typography
          sx={{
            fontSize: "20px",
            m: "auto 30px",
            color: "#164773",
            fontWeight: 800,
            width: "600px",
          }}
        >
          7.- MATCH THE DESCRIPTIONS WITH THE CORRECT PICTURE
        </Typography>
      </Stack>
      <Stack sx={{ display: "flex", flexDirection: "row", m: " 10px 55px" }}>
        <ModalExercises />
        <Typography sx={{ m: "auto 20px" }}>
          Match the descriptions with the correct picture
        </Typography>
      </Stack>
      <Stack sx={{ display: "flex", flexDirection: "row", m: "25px auto" }}>
        <img
          src={Img6501}
          alt="foto"
          style={{ width: "170px", marginLeft: "20px" }}
        />
        <img
          src={Img6502}
          alt="foto"
          style={{ width: "170px", marginLeft: "20px" }}
        />
        <img
          src={Img6503}
          alt="foto"
          style={{ width: "170px", marginLeft: "20px" }}
        />
        <img
          src={Img6504}
          alt="foto"
          style={{ width: "170px", marginLeft: "20px" }}
        />
      </Stack>
      <Stack sx={{ m: "50px auto 10px" }}>
        <Typography sx={{ fontWeight: 700 }}>105</Typography>
      </Stack>
    </Stack>
  );
}
