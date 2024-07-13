import {
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import ImgAji from "../../../../assets/ImgLibro1/Unit-3/ImgAji.png";
import ImgBall from "../../../../assets/ImgLibro1/Unit-3/ImgBall.png";
import ImgCine from "../../../../assets/ImgLibro1/Unit-3/ImgCine.png";
import ImgPC from "../../../../assets/ImgLibro1/Unit-3/ImgPC.png";
import ImgIceCream from "../../../../assets/ImgLibro1/Unit-3/ImgIceCream.png";
import ImgSnow from "../../../../assets/ImgLibro1/Unit-3/ImgSnow.png";

export default function Page19() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));

  const sentences = [
    { text: "I", options: "(like/don't like)", continuation: "spicy food." },
    {
      text: "You",
      options: "(like/don't like)",
      continuation: "watching movies.",
    },
    {
      text: "We",
      options: "(like/don't like)",
      continuation: "playing soccer.",
    },
    {
      text: "They",
      options: "(like/don't like)",
      continuation: "studying at night.",
    },
  ];

  return (
    <Stack
      sx={{
        m: "35px auto",
        minWidth: "1000px",
        border: "1px solid lightgray",
        p: "35px 35px 5px 5px",
        maxWidth: md ? "100%" : "1400px",
      }}
    >
      <Stack>
        <Typography sx={{ m: "35px 0px 35px 45px", fontSize: "20px" }}>
          4. Practice Exercises
        </Typography>
      </Stack>
      <Stack sx={{ display: "flex", flexDirection: "row" }}>
        <Stack sx={{ p: 2, maxWidth: 600, mx: "auto", borderRadius: "8px" }}>
          <Stack direction="row" alignItems="center" sx={{ mb: 2 }}>
            <ModalExercises />
            <Typography variant="h6" sx={{ ml: "25px", width: "350px" }}>
              Write sentences expressing likes or dislikes:
            </Typography>
          </Stack>
          {sentences.map((sentence, index) => (
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              key={index}
              sx={{ m: "25px 5px  15px 25px" }}
            >
              <Typography sx={{ fontSize: "18px", fontWeight: 500 }}>
                <strong>{index + 1}.</strong> {sentence.text}
              </Typography>
              <TextField variant="standard" sx={{ width: "100px", mx: 1 }} />
              <Typography
                sx={{ whiteSpace: "nowrap", fontSize: "18px", fontWeight: 500 }}
              >
                {" "}
                <strong>{sentence.options}</strong> {sentence.continuation}
              </Typography>
            </Stack>
          ))}
        </Stack>
        <Stack>
          <Stack sx={{ display: "flex", flexDirection: "row" }}>
            <img
              src={ImgAji}
              ast="foto1"
              style={{ width: "180px", margin: "0px 10px" }}
            />
            <img
              src={ImgCine}
              ast="foto2"
              style={{ width: "180px", margin: "0px 10px" }}
            />
          </Stack>
          <Stack sx={{ display: "flex", flexDirection: "row" }}>
            <img
              src={ImgBall}
              ast="foto3"
              style={{ width: "180px", margin: "10px" }}
            />
            <img
              src={ImgPC}
              ast="foto4"
              style={{ width: "180px", margin: "10px" }}
            />
          </Stack>
        </Stack>
      </Stack>
      <Stack
        sx={{ display: "flex", flexDirection: "row", m: "60px 45px 20px" }}
      >
        <ModalExercises />
        <Typography sx={{ m: "auto 25px", fontSize: "20px", width: "450px" }}>
          Convert these sentences to negative or affirmative:
        </Typography>
      </Stack>

      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          m: "0px 0px 15px 35px",
          p: "25px",
        }}
      >
        <Stack>
          <img
            src={ImgIceCream}
            alt="img1"
            style={{ width: "370px", margin: "15px" }}
          />
          <img
            src={ImgSnow}
            alt="img2"
            style={{ width: "370px", margin: "15px" }}
          />
        </Stack>
        <Stack sx={{ m: "15px 30px " }}>
          <Typography sx={{ fontSize: "18px", fontWeight: 500 }}>
            <strong>1.</strong> i don't like ice cream.
            <br /> (Change to like)
          </Typography>
          <TextField
            variant="standard"
            sx={{ width: "400px", mx: 2, mt: "10px" }}
          />
          <TextField
            variant="standard"
            sx={{ width: "400px", mx: 2, mt: "10px" }}
          />
          <TextField
            variant="standard"
            sx={{ width: "400px", mx: 2, mt: "10px" }}
          />
          <TextField
            variant="standard"
            sx={{ width: "400px", mx: 2, mt: "10px" }}
          />

          <Typography sx={{ fontSize: "18px", fontWeight: 500, mt: "35px" }}>
            <strong>2.</strong> They like winter.
            <br /> (Change to don't like)
          </Typography>
          <TextField
            variant="standard"
            sx={{ width: "400px", mx: 2, mt: "10px" }}
          />
          <TextField
            variant="standard"
            sx={{ width: "400px", mx: 2, mt: "10px" }}
          />
          <TextField
            variant="standard"
            sx={{ width: "400px", mx: 2, mt: "10px" }}
          />
          <TextField
            variant="standard"
            sx={{ width: "400px", mx: 2, mt: "10px" }}
          />
        </Stack>
      </Stack>
      <Stack>
        <Typography sx={{ m: "0px auto", fontWeight: 700 }}>26</Typography>
      </Stack>
    </Stack>
  );
}
