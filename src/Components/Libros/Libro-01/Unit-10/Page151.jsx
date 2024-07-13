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
      color: "orange",
      text: "Hey, John! I'm redecorating my apartment. Do you want to come over and help me choose where to put my new sofa and coffee table?",
    },
    {
      name: "John",
      color: "blue",
      text: "Sure, Alice! I think the sofa would look great under the window in your living room. And maybe put the coffee table in front of it?",
    },
    {
      name: "Alice",
      color: "orange",
      text: "Good idea! I also bought a new bed for my bedroom. Can you help me decide where to put it?",
    },
    {
      name: "John",
      color: "blue",
      text: "How about next to the wardrobe? That way, you'll have space to walk around.",
    },
    {
      name: "Alice",
      color: "orange",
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
        <Stack sx={{ m: "auto 0px" }}>
          <ModalExercises />
        </Stack>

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
            2.- Conversation
          </Typography>
        </Stack>
      </Stack>
      <Typography sx={{ m: "30px 200px" }}>My new apartment</Typography>

      <Stack
        sx={{
          padding: "20px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
        }}
      >
        <Stack spacing={2} sx={{ width: "500px" }}>
          {dialog.map((line, index) => (
            <Typography
              key={index}
              sx={{
                display: "flex",
                flexDirection: "row",
                fontWeight: 400,
                mt: "20px",
                fontSize: "14px",
              }}
            >
              <Stack
                component="span"
                sx={{
                  color: line.color,
                  fontWeight: "bold",
                  mr: "15px",
                  fontSize: "16px",
                }}
              >
                {line.name}:
              </Stack>{" "}
              {line.text}
            </Typography>
          ))}
        </Stack>
        <img src={ImgCouple} style={{ width: "250px", marginRight: "-50px" }} />
      </Stack>

      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          width: "500px",
          height: "50px",
          p: "10px",
          m: "0px 50px",
        }}
      >
        <Typography
          sx={{
            fontSize: "22px",
            m: "auto",
            color: "#164773",
            fontWeight: 800,
          }}
        >
          3.- FILL IN THE BLANKS ACTIVITY
        </Typography>
      </Stack>
      <Stack
        sx={{ display: "flex", flexDirection: "row", m: "35px 60px 20px" }}
      >
        <ModalExercises />
        <Typography sx={{ ml: "25px" }}>
          Fill in the blanks with the appropriate words from the word bank.
        </Typography>
      </Stack>

      <Stack sx={{ display: "flex", flexDirection: "row" }}>
        <Container sx={{ width: "500px" }}>
          <Box my={4}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography sx={{ fontWeight: 500, lineHeight: "30px" }}>
                  <strong>1.</strong> I have a cozy{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px" }}
                    variant="standard"
                  />{" "}
                  with a great view of the city.
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ fontWeight: 500, lineHeight: "30px" }}>
                  <strong>2.</strong> In the{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px" }}
                    variant="standard"
                  />{" "}
                  there's a comfortable{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px" }}
                    variant="standard"
                  />{" "}
                  where i like to read.
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
                  <strong>3.</strong> I put my magazines on the{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px" }}
                    variant="standard"
                  />{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px", ml: "20px" }}
                    variant="standard"
                  />{" "}
                  sofa.
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
                  <strong>4.</strong> My{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px" }}
                    variant="standard"
                  />
                  has a large{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px", ml: "15px" }}
                    variant="standard"
                  />{" "}
                  that lets in plenty of sunlight.
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ fontWeight: 500, lineHeight: "40px" }} s>
                  <strong>5.</strong> I placed my new{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px" }}
                    variant="standard"
                  />{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px", ml: "15px" }}
                    variant="standard"
                  />{" "}
                  the bedside table in my{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px", ml: "15px" }}
                    variant="standard"
                  />
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ fontWeight: 500, lineHeight: "40px" }} s>
                  <strong>6.</strong> There is spacious{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px" }}
                    variant="standard"
                  />
                  for my clothes{" "}
                  <TextField
                    sx={{ mt: "-3px", width: "110px", ml: "15px" }}
                    variant="standard"
                  />{" "}
                  my bed.
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Container>

        <Stack sx={{ m: "auto", mr: "150px" }}>
          <Typography sx={{ m: "10px" }}>Word Blank</Typography>
          {words.map((item, index) => (
            <Typography key={index} sx={{ fontWeight: "500" }}>
              {item.n}. {item.word}{" "}
            </Typography>
          ))}
        </Stack>
      </Stack>

      <Stack sx={{ m: "50px auto 10px" }}>
        <Typography sx={{ fontWeight: 700 }}>102</Typography>
      </Stack>
    </Stack>
  );
}
