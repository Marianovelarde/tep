import { Stack, Typography, Box } from "@mui/material";
import React from "react";
import ImgRoom1 from "../../../../assets/ImgLibro1/Unit-10/ImgRoom1.png";
import ImgRoom2 from "../../../../assets/ImgLibro1/Unit-10/ImgRoom2.png";
import ImgRoom3 from "../../../../assets/ImgLibro1/Unit-10/ImgRoom3.png";
import ImgRoom4 from "../../../../assets/ImgLibro1/Unit-10/ImgRoom4.png";
import ImgRoom5 from "../../../../assets/ImgLibro1/Unit-10/ImgRoom5.png";
import ImgRoom6 from "../../../../assets/ImgLibro1/Unit-10/ImgRoom6.png";
import ImgRoom7 from "../../../../assets/ImgLibro1/Unit-10/ImgRoom7.png";
import ImgRoom8 from "../../../../assets/ImgLibro1/Unit-10/ImgRoom8.png";

export default function Page150() {
  const text = [
    "- Kitchen: Where food is prepared and cooked.",
    "- Living Room: A common area for sitting and relaxing",
    "- Bedroom: A room used for sleeping.",
    "- Bathroom: A room containing a toilet and shower/bath.",
    "- Dining Room: A room where meals are eaten.",
  ];

  const text2 = [
    "- Kitchen: Refrigerator, stove, sink, table, chairs. ",
    "- Living Room: Sofa, armchair, coffee table, television, lamp.",
    "- Bedroom: Bed, wardrobe, dresser, bedside table, mirror. ",
    "- Bathroom: Bathtub, sink, mirror, toilet, towel rack.",
    "- Dining Room: Dining table, chairs, sideboard, chandelier",
  ];

  return (
    <Stack
      sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}
    >

      <Box
        sx={{
          width: "370px",
          height: "41px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginLeft: "5px",
          mt: "42px",
          ml: "36px"
        }}
      >
        <Typography
          sx={{
            fontSize: "20px",
            fontWeight: 700,
            lineHeight: "24.38px",
            color: "#164773",
          }}
        >
          1.- VOCABULARY INTRODUCTION
        </Typography>
      </Box>

      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
          mt: "10px",
        }}
      >
        <Stack sx={{ width: "260px", height: "173px", m: "auto 0px", ml: "37px" }}>
          <Typography sx={{ fontSize: "12px", textAlign:"justify" }}>1. Rooms in the House</Typography>
          {text.map((item, index) => (
            <Typography
              key={index}
              sx={{ fontSize: "12px", fontWeight: 400, mt: "5px", mr: " 35px", textAlign:"justify" }}
            >
              {item}
            </Typography>
          ))}
        </Stack>
        <Stack sx={{ display: "flex", flexDirection: "row", mr: "40px" }}>
          <Stack>
            <img
              src={ImgRoom1}
              alt="foto"
              style={{ height: "120.1px", width: "125px", marginRight: "10px", marginBottom: "10px" }}
            />
            <img
              src={ImgRoom3}
              alt="foto"
              style={{ height: "120.1px", width: "125px" }}
            />
          </Stack>
          <Stack>
            <img
              src={ImgRoom2}
              alt="foto"
              style={{ height: "120.1px", width: "125px", marginRight: "10px", marginBottom: "10px" }}
            />
            <img
              src={ImgRoom4}
              alt="foto"
              style={{ height: "120.1px", width: "125px" }}
            />
          </Stack>
        </Stack>
      </Stack>
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
          mt: "31px",
        }}
      >
        <Stack sx={{ mt: "31px", ml: "37px", width: "268.65px", height: "212.17px" }}>
          <Typography sx={{ fontSize: "12px" }}>2. Furniture and Items in Each Room </Typography>
          {text2.map((item, index) => (
            <Typography
              key={index}
              sx={{ fontSize: "12px", textAlign:"justify" , fontWeight: 400, mt: "5px", mr: " 35px" }}
            >
              {item}
            </Typography>
          ))}
        </Stack>

        <Stack sx={{ display: "flex", flexDirection: "row", mr: "40px" }}>
          <Stack>
            <img
              src={ImgRoom5}
              alt="foto"
              style={{ height: "120.1px", width: "125px", marginRight: "10px", marginBottom: "10px" }}
            />
            <img
              src={ImgRoom7}
              alt="foto"
              style={{ height: "120.1px", width: "125px" }}
            />
          </Stack>
          <Stack>
            <img
              src={ImgRoom6}
              alt="foto"
              style={{ height: "120.1px", width: "125px", marginRight: "10px", marginBottom: "10px" }}
            />
            <img
              src={ImgRoom8}
              alt="foto"
              style={{ height: "120.1px", width: "125px" }}
            />
          </Stack>
        </Stack>
      </Stack>

      <Stack
        sx={{
          mt: "12px",
          ml: "42px",
          width: "542px",
          height: "158px",
          bgcolor: "#D9E8FF",
          borderRadius: "35px",
          boxShadow: "10px 10px 0px 0px #4F8AE3",
        }}
      >
        <Stack sx={{ mt: "12px", ml: "24px" }}>
          <Typography sx={{ fontSize: "15px", fontWeight: 700, width: "200px" }}>
            Total Tip: Keep in mind
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              mt: "5px",
              width: "513px",
              height: "35px",
              fontSize: "12px",
            }}
          >
            A <strong>house</strong> is a building where people live. It is made
            of things like bricks and wood. It has rooms like a kitchen and a
            bedroom.
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              mt: "5px",
              width: "513px",
              height: "35px",
              fontSize: "12px",
            }}
          >
            A <strong>home</strong> is where you feel happy and safe. It's where
            your family is and where you make special memories.
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              width: "513px",
              height: "35px",
              fontSize: "12px",
            }}
          >
            So, a house is a place you can see and touch, but a home is about
            how you feel inside it.
          </Typography>
        </Stack>
      </Stack>

      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>101</Typography>
      </Box>
    </Stack>
  );
}
