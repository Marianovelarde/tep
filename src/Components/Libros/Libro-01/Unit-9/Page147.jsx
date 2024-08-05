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
import ModalExercises from "../../../ModalExercises/ModalExercises";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";

export default function Page147() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Stack sx={{ display: "flex", flexDirection: "row", ml: "27px", mt: "43px" }}>
        <ModalExercises />
        <Typography sx={{ width: "379px", fontSize: "12px", mt: "auto", mb: "auto", ml: "12px" }}>
          Use the vocabulary words to complete the sentences.
        </Typography>
      </Stack>


      <li
        style={{ fontWeight: 500, width: "453px", marginTop: "15px", marginLeft: "27px", fontSize: "12px", marginBottom: "-15px" }}
      >
        Each sentence may include more than one blank; fill each blank with a
        different weather word from the list below.
      </li>


      <Box sx={{ width: "516px", ml: "41px", mt: "26px" }}>

        <Typography sx={{ fontWeight: 400, mt: "18px", fontSize: "12px", textAlign: "justify", lineHeight: "16px" }}>
          <strong>1.</strong> The forecast predicts a <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> but <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> day, so you might not need a jacket, but don't forget your sunglasses!
        </Typography>


        <Typography sx={{ fontWeight: 400, mt: "18px", fontSize: "12px", textAlign: "justify", lineHeight: "16px" }}>
          <strong>2.</strong>Last night was<TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-10px" }} variant="standard" />; we could hear the <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> howling outside as we sat cozy  by the fire.
        </Typography>

        <Typography sx={{ fontWeight: 400, mt: "18px", fontSize: "12px", textAlign: "justify", lineHeight: "16px" }}>
          <strong>3.</strong> During the hike, the weather turned <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> with a <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> breeze
          that hinted at a coming. <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" />.
        </Typography>


        <Typography sx={{ fontWeight: 400, mt: "18px", fontSize: "12px", textAlign: "justify", lineHeight: "16px" }}>
          <strong>4.</strong> It's unusual for July to be this <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" />, with <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> skies
          that look more like November.
        </Typography>


        <Typography sx={{ fontWeight: 400, mt: "18px", fontSize: "12px", textAlign: "justify", lineHeight: "16px" }}>
          <strong>5.</strong> The <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> morning was a relief after the heatwave, but it made the roads{" "}
          <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> and tricky to navigate.
        </Typography>

      </Box>

      <Stack sx={{ m: "25px 45px" }}>
        <Typography sx={{ width: "519px", height: "41px", fontSize: "12px", fontWeight: 400 }}>
          {" "}
          <strong>Vocabulary Words:</strong> Sunny, Cloudy, Windy, Rainy, Snowy,
          Stormy, Foggy, Hot, Cold, Mild.
        </Typography>
      </Stack>

      <Stack sx={{ display: "flex", flexDirection: "row", ml: "40px", }}>

        <h3 className="blueTitleWBG" style={{ fontSize: "20 px", width: "483px", margin: "0px" }}>
          5.- Listening Activity: Weather and Seasons Tour
        </h3>

      </Stack>

      <Stack sx={{ display: "flex", flexDirection: "row", mt: "29px", ml: "28px",mb:"12px", alignItems: "center" }}>
        <Stack sx={{ display: "flex", flexDirection: "row", ml: "27px" }}>
          <ModalExercises />
          <Typography sx={{ width: "379px", fontSize: "12px", mt: "auto", mb: "auto", ml: "12px" }}>
            Listen carefully and complete the following questions, you can only
            include ONE word, a number or a date
          </Typography>
          <IconButton>
            <VolumeUpIcon sx={{ fontSize: "18px", color: "#164773" }} />
          </IconButton>
        </Stack>
      </Stack>


      <Stack sx={{ width: "269px", ml: "52px" }}>

        <Typography sx={{ fontSize: "12px", fontWeight: 600, mb:"8px" }}>
          Weather and Seasons Tour
        </Typography>


        <Box sx={{ width: "269px", height: "111px" }}>

          <Typography sx={{ fontWeight: 500, fontSize: "12px" }}>
            Start time:<TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> am
          </Typography>

          <Typography sx={{ fontWeight: 500, fontSize: "12px", m: "0px" }}>
            Season when the tour starts:<TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" />
          </Typography>

          <Typography sx={{ fontWeight: 500, fontSize: "12px" }}>
            Price of tickets: £ <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" />
          </Typography>

          <Typography sx={{ fontWeight: 500, fontSize: "12px" }}>
            Where to get a map: <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> center
          </Typography>

          <Typography sx={{ fontWeight: 500, fontSize: "12px" }}>
            Height of Blue Peak:<TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> metres
          </Typography>

          <Typography sx={{ fontWeight: 500, fontSize: "12px" }}>
            Where the tour ends: <TextField sx={{ width: "55px", bottom: "16px", marginBottom: "-12px" }} variant="standard" /> Village
          </Typography>

        </Box>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>98</Typography>
      </Box>
    </Stack >
  );
}
