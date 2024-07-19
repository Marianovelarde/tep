import {
  Box,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import ImgCouple from "../../../../assets/ImgLibro1/Unit-10/ImgCouple.png";

export default function Page151() {
  const dialog = [
    {
      name: "Alice",
      color: "#FEC200",
      text: "Hey, John! I'm redecorating my apartment. Do you want to come over and help me choose where to put my new sofa and coffee table?",
    },
    {
      name: "John",
      color: "#4F8AE3",
      text: "Sure, Alice! I think the sofa would look great under the window in your living room. And maybe put the coffee table in front of it?",
    },
    {
      name: "Alice",
      color: "#FEC200",
      text: "Good idea! I also bought a new bed for my bedroom. Can you help me decide where to put it?",
    },
    {
      name: "John",
      color: "#4F8AE3",
      text: "How about next to the wardrobe? That way, you'll have space to walk around.",
    },
    {
      name: "Alice",
      color: "#FEC200",
      text: "Perfect! Thanks for your help, John.",
    },
  ];

  const words = [
    { n: "1", word: "Apartment" },
    { n: "2", word: "Sofa" },
    { n: "3", word: "Coffee table" },
    { n: "4", word: "Window" },
    { n: "5", word: "Living room" },
    { n: "5", word: "Bed" },
    { n: "6", word: "Bedroom" },
    { n: "7", word: "Next to" },
    { n: "8", word: "Wardrobe" },
    { n: "9", word: "Under" },
  ];

  return (
    <Stack
      sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}
    >
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          ml: "40px",
          mt: "48px",
          width: "650px",
        }}
      >
        <Stack sx={{ mt: "6px" }}>
          <ModalExercises />
        </Stack>

        <Box
          sx={{
            width: "232px",
            height: "41px",
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: "5px",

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
            2.- CONVERSATION
          </Typography>
        </Box>
      </Stack>
      <Typography sx={{ mt: "36px", width: "100%", textAlign: "center" }}>My new apartment</Typography>

      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
          ml: "20px",
          mt: "20px",
          textAlign: "justify"

        }}
      >
        <Stack spacing={2} sx={{ width: "355px" }}>
          {dialog.map((line, index) => (
            <Typography
              key={index}
              sx={{
                display: "flex",
                flexDirection: "row",

                fontWeight: 400,
                fontSize: "12px",

              }}
            >
              <Stack
                component="span"
                sx={{
                  color: line.color,
                  fontWeight: "bold",
                  mr: "15px",
                  fontSize: "12px",
                }}
              >
                {line.name}:
              </Stack>{" "}
              {line.text}
            </Typography>
          ))}
        </Stack>
        <Stack style={{ position: "relative", overflow: "hidden", width: "221px", height: "259px", left: "12px" }}>
          <img
            src={ImgCouple}
            style={{
              position: "absolute",
              width: "221px",
              height: "259px"
            }}
          />
        </Stack>
      </Stack>

      <Box
        sx={{
          width: "365px",
          height: "41px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: "8px",
          ml: "40px",
          mt: "26px",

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
          3.- FILL IN THE BLANKS ACTIVITY
        </Typography>
      </Box>

      <Box sx={{ display: "flex", gap: "10px", ml: "36px", mt: "12px" }}>
        <ModalExercises />
        <p className="bold" style={{ fontSize: "12px", width: "534px" }}>
          Fill in the blanks with the appropriate words from the word bank.
        </p>
      </Box>

      <Stack sx={{ display: "flex", flexDirection: "row", ml: "36px", mt: "27px", width: "100%" }}>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            mt:"-10px",
            height: "273px",
            width: "325",
          }}
        >
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px", width: "325px", textAlign: "justify" }}
          >
            <span className="bold">1.</span>  I have a cozy ________ with a great view of the city.
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px", width: "325px", textAlign: "justify", mt: "-10px", }}
          >
            <span className="bold">2.</span> In the ________ there's a comfortable ________ where I like to read.
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px", width: "325px", textAlign: "justify", mt: "-8px", }}
          >
            <span className="bold">3.</span>  I put my magazines on the __________ __________ sofa.
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px", width: "325px", textAlign: "justify", mt: "-8px", }}
          >
            <span className="bold">4.</span> My __________ has a large __________ that lets in plenty of sunlight.
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px", width: "325px", textAlign: "justify", mt: "-8px", }}
          >
            <span className="bold">5.</span>  I placed my new __________ __________ the bedside table in my __________.
          </Typography>

          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 400,
              height: "55px",
              marginBottom: "12px",
              width: "325px", textAlign: "justify", mt: "-8px",
            }}
          >
            <span className="bold">6.</span>  There is a spacious __________ for clothes __________ my bed.
          </Typography>

        </Box>

        <Stack sx={{ mr: "150px", ml: "95px", width: "107px", height: "165px" }}>
          <Typography sx={{}}>Word Blank</Typography>
          {words.map((item, index) => (
            <Typography key={index} sx={{ fontWeight: "600", fontSize: "12px", width: "107px", textAlign: "justify" }}>
              {item.n}. {item.word}{" "}
            </Typography>
          ))}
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>102</Typography>
      </Box>
    </Stack >
  );
}
