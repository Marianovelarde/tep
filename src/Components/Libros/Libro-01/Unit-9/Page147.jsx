import {
  Box,
  Container,
  Grid,
  IconButton,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";

export default function Page147() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Stack
      sx={{
        m: "20px auto",
        minWidth: "1000px",
        border: "1px solid lightgray",
        p: "35px 0px 5px",
        maxWidth: md ? "100%" : "1800px",
      }}
    >
      <Stack sx={{ display: "flex", flexDirection: "row", m: "0px 40px" }}>
        <ModalExercises />
        <Typography sx={{ m: "auto 25px", fontSize: "16px" }}>
          Use the vocabulary words to complete the sentences.
        </Typography>
      </Stack>

      <Stack>
        <Typography
          sx={{ fontWeight: 500, width: "700px", m: "25px 50px 0px" }}
        >
          Each sentence may include more than one blank; fill each blank with a
          different weather word from the list below.
        </Typography>
      </Stack>

      <Container sx={{ width: "950px" }}>
        <Box my={4}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography
                sx={{ fontWeight: 500, mt: "18px", lineHeight: "30px" }}
              >
                <strong>1.</strong> The forecast predicts a{" "}
                <TextField sx={{ width: "110px" }} variant="standard" /> but{" "}
                <TextField sx={{ width: "110px" }} variant="standard" /> day, so
                you might not need a jacket, but don't forget your sunglasses!
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography
                sx={{ fontWeight: 500, mt: "18px", lineHeight: "30px" }}
              >
                <strong>2.</strong> Last night was{" "}
                <TextField sx={{ width: "110px" }} variant="standard" />; we
                could hear the{" "}
                <TextField sx={{ width: "110px" }} variant="standard" /> howling
                outside as we sat cozy by the fire.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography
                sx={{ fontWeight: 500, mt: "18px", lineHeight: "40px" }}
              >
                <strong>3.</strong> During the hike, the weather turned{" "}
                <TextField sx={{ width: "110px" }} variant="standard" /> with a{" "}
                <TextField sx={{ width: "110px" }} variant="standard" /> breeze
                that hinted at a coming{" "}
                <TextField sx={{ width: "110px" }} variant="standard" />.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography
                sx={{ fontWeight: 500, mt: "18px", lineHeight: "40px" }}
              >
                <strong>4.</strong> It's unusual for July to be this{" "}
                <TextField sx={{ width: "110px" }} variant="standard" />, with{" "}
                <TextField sx={{ width: "110px" }} variant="standard" /> skies
                that look more like November.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography
                sx={{ fontWeight: 500, mt: "18px", lineHeight: "40px" }}
                s
              >
                <strong>5.</strong> The{" "}
                <TextField sx={{ width: "110px" }} variant="standard" /> morning
                was a relief after the{" "}
                <TextField sx={{ width: "110px" }} variant="standard" />{" "}
                heatwave, but it made the roads{" "}
                <TextField sx={{ width: "110px" }} variant="standard" /> and
                tricky to navigate.
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Container>

      <Stack sx={{ m: "25px 45px" }}>
        <Typography sx={{ width: "650px", fontWeight: 400 }}>
          {" "}
          <strong>Vocabulary Words:</strong> Sunny, Cloudy, Windy, Rainy, Snowy,
          Stormy, Foggy, Hot, Cold, Mild
        </Typography>
      </Stack>

      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "25px",
          width: "580px",
          height: "90px",
          p: "5px 30px",
          m: "0px 40px",
        }}
      >
        <Typography
          sx={{
            fontSize: "20px",
            m: "auto 25px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
          5.- LISTENING ACTIVITY: WEATHER AND SEASONS TOUR
        </Typography>
      </Stack>

      <Stack sx={{ display: "flex", flexDirection: "row", m: "35px 40px" }}>
        <ModalExercises />
        <Typography sx={{ width: "700px", m: "auto 25px" }}>
          Listen carefully and complete the following questions, you can only
          include ONE word, a number or a date
        </Typography>
        <IconButton>
          <VolumeUpIcon sx={{ fontSize: "35px", color: "#164773" }} />
        </IconButton>
      </Stack>
      <Typography sx={{ m: "20px 60px 0px" }}>
        Weather and Seasons Tour
      </Typography>

      <Container sx={{ width: "500px", ml: "40px" }}>
        <Box my={4}>
          <Grid container spacing={3}>
            <Grid item xs={10}>
              <Typography sx={{ fontWeight: 500 }}>
                Start time:{" "}
                <TextField
                  sx={{ width: "80px", mt: "-10px" }}
                  variant="standard"
                />{" "}
                am
              </Typography>
            </Grid>
            <Grid item xs={10}>
              <Typography sx={{ fontWeight: 500 }}>
                Season when the tour starts:{" "}
                <TextField
                  sx={{ width: "80px", mt: "-10px" }}
                  variant="standard"
                />
              </Typography>
            </Grid>
            <Grid item xs={10}>
              <Typography sx={{ fontWeight: 500 }}>
                Price of tickets: £
                <TextField
                  sx={{ width: "80px", mt: "-10px" }}
                  variant="standard"
                />
              </Typography>
            </Grid>
            <Grid item xs={10}>
              <Typography sx={{ fontWeight: 500 }}>
                Where to get a map:{" "}
                <TextField
                  sx={{ width: "80px", mt: "-10px" }}
                  variant="standard"
                />{" "}
                center
              </Typography>
            </Grid>
            <Grid item xs={10}>
              <Typography sx={{ fontWeight: 500 }}>
                Height of Blue Peak:{" "}
                <TextField
                  sx={{ width: "80px", mt: "-10px" }}
                  variant="standard"
                />{" "}
                metres
              </Typography>
            </Grid>
            <Grid item xs={10}>
              <Typography sx={{ fontWeight: 500 }}>
                Where the tour ends:{" "}
                <TextField
                  sx={{ width: "80px", mt: "-10px" }}
                  variant="standard"
                />{" "}
                Village
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Container>
      <Stack sx={{ m: "35px auto 10px" }}>
        <Typography sx={{ fontWeight: 700 }}>98</Typography>
      </Stack>
    </Stack>
  );
}
