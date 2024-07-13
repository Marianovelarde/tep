import { Stack, Typography } from "@mui/material";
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
          width: "550px",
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
          1.- VOCABULARY INTRDUCTION
        </Typography>
      </Stack>

      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
          mt: "40px",
        }}
      >
        <Stack sx={{ width: "400px", m: "auto 0px" }}>
          <Typography>1. Rooms in the House</Typography>
          {text.map((item, index) => (
            <Typography
              key={index}
              sx={{ fontSize: "16px", fontWeight: 400, mt: "5px", mr: " 35px" }}
            >
              {item}
            </Typography>
          ))}
        </Stack>
        <Stack sx={{ display: "flex", flexDirection: "row" }}>
          <Stack>
            <img
              src={ImgRoom1}
              alt="foto"
              style={{ width: "150px", margin: "5px" }}
            />
            <img
              src={ImgRoom3}
              alt="foto"
              style={{ width: "150px", margin: "5px" }}
            />
          </Stack>
          <Stack>
            <img
              src={ImgRoom2}
              alt="foto"
              style={{ width: "150px", margin: "5px" }}
            />
            <img
              src={ImgRoom4}
              alt="foto"
              style={{ width: "150px", margin: "5px" }}
            />
          </Stack>
        </Stack>
      </Stack>
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
          mt: "60px",
        }}
      >
        <Stack sx={{ m: "auto 0px", width: "400px" }}>
          <Typography>2. Furniture and Items in Each Room </Typography>
          {text2.map((item, index) => (
            <Typography
              key={index}
              sx={{ fontSize: "16px", fontWeight: 400, mt: "5px", mr: " 35px" }}
            >
              {item}
            </Typography>
          ))}
        </Stack>

        <Stack sx={{ display: "flex", flexDirection: "row" }}>
          <Stack>
            <img
              src={ImgRoom5}
              alt="foto"
              style={{ width: "150px", margin: "5px" }}
            />
            <img
              src={ImgRoom7}
              alt="foto"
              style={{ width: "150px", margin: "5px" }}
            />
          </Stack>
          <Stack>
            <img
              src={ImgRoom6}
              alt="foto"
              style={{ width: "150px", margin: "5px" }}
            />
            <img
              src={ImgRoom8}
              alt="foto"
              style={{ width: "150px", margin: "5px" }}
            />
          </Stack>
        </Stack>
      </Stack>

      <Stack
        sx={{
          m: "35px auto",
          width: "800px",
          bgcolor: "#D9E8FF",
          height: "220px",
          borderRadius: "35px",
          boxShadow: "10px 10px 0px 0px #4F8AE3",
        }}
      >
        <Stack sx={{ m: "20px auto" }}>
          <Typography sx={{ fontSize: "18px", fontWeight: 700 }}>
            Total Tip: Keep in mind
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              mt: "10px",
              width: "720px",
              fontSize: "16px",
            }}
          >
            A <strong>house</strong> is a building where people live. It is made
            of things like bricks and wood. It has rooms like a kitchen and a
            bedroom.
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              mt: "10px",
              width: "720px",
              fontSize: "16px",
            }}
          >
            A <strong>home</strong> is where you feel happy and safe. It's where
            your family is and where you make special memories.
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              mt: "10px",
              width: "720px",
              fontSize: "16px",
            }}
          >
            So, a house is a place you can see and touch, but a home is about
            how you feel inside it.
          </Typography>
        </Stack>
      </Stack>

      <Stack sx={{ m: "10px auto 5px" }}>
        <Typography sx={{ fontWeight: 700 }}>101</Typography>
      </Stack>
    </Stack>
  );
}
