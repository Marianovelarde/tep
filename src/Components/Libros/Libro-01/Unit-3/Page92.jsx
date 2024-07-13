import {
  Avatar,
  Checkbox,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import ImgFridge from "../../../../assets/ImgLibro1/Unit-3/ImgFridge.png";
import ImgCouple from "../../../../assets/ImgLibro1/Unit-3/ImgCouple.png";

export default function Page92() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));

  const items = [
    "Cheese",
    "Milk",
    "Apples",
    "Juice",
    "Watermelon",
    "Onion",
    "Pizza",
    "Hamburger",
  ];

  const dialog = [
    { speaker: "Mia", text: "Hello, Tom. Do you eat breakfast?" },
    { speaker: "Tom", text: "Yes, I eat some bread. And you?" },
    { speaker: "Mia", text: "No, I don't eat any breakfast." },
    { speaker: "Tom", text: "Do you want some apple? I have one." },
    { speaker: "Mia", text: "Yes, please. Thank you!" },
    { speaker: "Tom", text: "Are you hungry for lunch?" },
    { speaker: "Mia", text: "Yes, I am. Do we have any sandwiches?" },
    { speaker: "Tom", text: "Yes, we have some sandwiches in the kitchen." },
    { speaker: "Mia", text: "Good. I like sandwiches." },
    { speaker: "Tom", text: "What do you eat for dinner?" },
    { speaker: "Mia", text: "I eat some rice and vegetables. And you?" },
    { speaker: "Tom", text: "I eat some chicken and potatoes." },
    { speaker: "Mia", text: "That sounds good." },
    { speaker: "Tom", text: "Yes, I like dinner." },
  ];

  return (
    <Stack
      sx={{
        m: "35px auto",
        minWidth: "1000px",
        border: "1px solid lightgray",
        p: "35px 0px 5px",
        maxWidth: md ? "100%" : "1800px",
      }}
    >
      <Stack sx={{ m: "0px auto 25px" }}>
        <Typography
          sx={{ color: "#164773", fontSize: "25px", fontWeight: 800 }}
        >
          FOOD IN THE FRIDGE
        </Typography>
      </Stack>

      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "25px",
          width: md ? "90%" : "90%",
          height: "80px",
          p: "10px",
          m: "0px auto ",
        }}
      >
        <Typography
          sx={{
            fontSize: "25px",
            m: "5px 50px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
          1.- VOCABULARY EXERCISE: MATCH FOOD WITH QUANTITIES
        </Typography>
      </Stack>

      <Stack sx={{ display: "flex", flexDirection: "row", m: "35px" }}>
        <ModalExercises />
        <Typography sx={{ m: "auto 25px", width: "400px", fontWeight: 600 }}>
          Look at the following picture. What do you see in the fridge? Check
          the correct answers:
        </Typography>
      </Stack>

      <Stack sx={{ display: "flex", flexDirection: "row", m: "0px auto" }}>
        <Stack
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            p: 1,
          }}
        >
          <List>
            {items.map((item, index) => (
              <ListItem
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-around",
                  width: "400px",
                  height: "58px",
                }}
              >
                <Typography variant="body1" sx={{ minWidth: 30 }}>
                  {" "}
                  <strong>{index + 1}.</strong>{" "}
                </Typography>
                <ListItemText
                  primary={item}
                  sx={{ flexGrow: 1, fontWeight: 400 }}
                />
                <FormControlLabel
                  control={<Checkbox sx={{ transform: "scale(1.8)" }} />}
                  sx={{ marginLeft: "auto" }}
                />
              </ListItem>
            ))}
          </List>
        </Stack>

        <Stack>
          <img
            src={ImgFridge}
            alt="imagen"
            style={{ width: "420px", margin: "25px 35px", height: "450px" }}
          />
        </Stack>
      </Stack>
      <Stack sx={{ display: "flex", flexDirection: "row", m: "25px" }}>
        <ModalExercises sx={{ m: "auto 0px" }} />
        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: md ? "90%" : "90%",
            height: "50px",
            p: "10px",
            m: "0px auto ",
          }}
        >
          <Typography
            sx={{
              fontSize: "25px",
              m: "5px 50px",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            2.- SPEAKING: WHAT DO YOU HAVE FOR BREAKFAST?
          </Typography>
        </Stack>
      </Stack>

      <Stack
        sx={{
          display: "flex",
          justifyContent: "center",
          p: 1,
          flexDirection: "row",
        }}
      >
        <Stack sx={{ maxWidth: 600, p: 3 }}>
          <Stack spacing={1}>
            {dialog.map((line, index) => (
              <Stack
                key={index}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "flex-start",
                }}
              >
                <Stack sx={{ display: "flex", flexDirection: "row" }}>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      color: line.speaker === "Mia" ? "#ff8c00" : "#1e90ff",
                    }}
                  >
                    {line.speaker}:
                  </Typography>
                  <Typography sx={{ ml: "10px" }}>{line.text}</Typography>
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Stack>
        <img
          src={ImgCouple}
          alt="foto2"
          style={{ width: "410px", height: "280px", margin: "auto 20px" }}
        />
      </Stack>

      <Stack>
        <Typography sx={{ fontWeight: 700, m: "25px auto 10px" }}>
          23
        </Typography>
      </Stack>
    </Stack>
  );
}
