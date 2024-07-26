import { Stack, Typography, useMediaQuery, useTheme, Box } from "@mui/material";
import ImgSun from "../../../../assets/ImgLibro1/Unit-9/ImgSun.png";
import ImgCity from "../../../../assets/ImgLibro1/Unit-9/ImgCity.png";
import ModalExercises from "../../../ModalExercises/ModalExercises";

export default function Page149() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
        }}
      >
        <Stack sx={{ mt: "43px", ml: '27px' }}>
          <Typography sx={{ fontSize: '12px', fontWeight: 700 }}>3. Wednesday - Olivia in Oklahoma: </Typography>
          <Typography
            sx={{ width: '268px', fontWeight: 400, fontSize: "12px", textAlign: 'justify', mr: '43px' }}
          >
            {" "}
            The weather was surprisingly hot for this time of year, and not a
            cloud in sight. The sunny skies made it a perfect day for a picnic,
            but the windy conditions posed a challenge for outdoor activities.
          </Typography>

          <Typography sx={{ fontSize: '12px', fontWeight: 700, mt: '34px' }}>
            4. Thursday - Ethan in Edinburgh:{" "}
          </Typography>
          <Typography
            sx={{ width: '268px', fontWeight: 400, fontSize: "12px", textAlign: 'justify' }}
          >
            A thick foggy haze engulfed the city in the early hours. As the day
            progressed, the fog lifted, revealing a stormy sky. By afternoon,
            thunder could be heard in the distance as lightning streaked across
            the sky.
          </Typography>
        </Stack>
        <Stack>
          <img src={ImgSun} alt="" style={{ width: '258px', height: '120px', marginTop: '28px' }} />
          <img src={ImgCity} alt="" style={{ width: "258px", height: '120px', marginTop: "28px" }}
          />
        </Stack>
      </Stack>

      <Stack
        sx={{ display: "flex", flexDirection: "row", m: "54px 0px 0px 30px" }}
      >
        <ModalExercises />
        <Typography sx={{ ml: "12px", mt: 'auto', mb: 'auto', fontSize: "12px", fontWeight: 600 }}>
          Activity 1: True or False
        </Typography>
      </Stack>
      <Stack sx={{ mt: "22px", ml: '27px', height:'15px', width:'453px' }}>
        <Typography sx={{ fontWeight: 400, fontSize: "12px" }}>
          Decide if the following statements are true or false based on the
          reading.
        </Typography>

        <Typography sx={{ fontWeight: 400, mt: "40px", width: "364px", fontSize:"12px" }}>
          <strong>A.</strong> Maria experienced a warm and sunny day in Moscow.{" "}
          <strong> (True/False)</strong>{" "}
        </Typography>
        <Typography sx={{ fontWeight: 400, mt: "40px", width: "364px" ,fontSize:"12px"}}>
          <strong>B.</strong> David mentioned that the weather was hot and dry
          in Dublin. <strong> (True/False)</strong>{" "}
        </Typography>

        <Typography sx={{ fontWeight: 400, mt: "40px", width: "364px", fontSize:"12px" }}>
          <strong>C.</strong>Olivia enjoyed a mild and cloudy day suitable for
          outdoor activities. <strong> (True/False)</strong>{" "}
        </Typography>
        <Typography sx={{ fontWeight: 400, mt: "40px", width: "364px", fontSize:"12px" }}>
          <strong>D.</strong> Ethan witnessed both foggy and stormy weather
          conditions in Edinburgh. <strong> (True/False)</strong>{" "}
        </Typography>
      </Stack>

      <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
        <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>97</Typography>
      </Box>
    </Stack>
  );
}
