import {
  Box,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page139_1.png";

const Page139 = () => {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: 1,
        position: "relative",
        background: "linear-gradient(to bottom, #79C1F4,#93F9FF)",
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: "100%",
          paddingTop: "42px",
          paddingLeft: "22px",
        }}
      >
        <Box
          sx={{
            width: "260px",
            height: "41px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            marginLeft: "14px",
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
            6.- Pronunciation
          </Typography>
        </Box>
        <Box
          sx={{
            width: "575px",
            height: "320px",
            border: "5px solid #164773",
            borderRadius: "38px",
            bgcolor: "#FFFFFF",
            position: "relative",
            marginTop: "32px",
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              paddingLeft: "20px",
              paddingTop: "22px",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                Pronunciation of /t/ and /d/ in Past Tense Endings
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /t/ Sound in Past Tense Endings
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                The /t/ sound is used in the past tense endings of regular verbs
                after voiceless sounds. A voiceless sound is made without
                vibrating the vocal cords. Here are some examples of voiceless
                sounds and corresponding past-tense verbs:
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /p/ (as in sip): "sipped"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /k/ (as in look): "looked"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /f/ (as in laugh): "laughed"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /θ/ (as in think): "thought"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /s/ (as in pass): "passed"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /ʃ/ (as in wash): "washed"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /ʧ/ (as in watch): "watched"
              </Typography>
            </Box>

            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              Example Words: walked, missed, laughed, watched, fixed, passed,
              helped, kissed, cooked, jumped, talked, wished.
            </Typography>
          </Box>
          <img
            style={{
              position: "absolute",
              top: "-30px",
              left: "519px",
              width: "26px",
              height: "53px",
            }}
            src={imagen1}
            alt=""
          />
        </Box>
        <Box
          sx={{
            width: "575px",
            height: "320px",
            border: "5px solid #164773",
            borderRadius: "38px",
            bgcolor: "#FFFFFF",
            position: "relative",
            marginTop: "35px",
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              paddingLeft: "20px",
              paddingTop: "22px",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /d/ Sound in Past Tense Endings
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                The /d/ sound is used after voiced sounds. Voiced sounds occur
                when the vocal cords vibrate during the making of the sound.
                Here are some examples of voiced sounds and corresponding
                past-tense verbs:
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /b/ (as in rob): "robbed"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /g/ (as in bag): "bagged"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /v/ (as in love): "loved"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /ð/ (as in breathe): "breathed"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /z/ (as in use): "used"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /ʒ/ (as in measure): "measured"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /ʤ/ (as in judge): "judged"
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                /m/, /n/, /l/, and vowels: "slammed," "planned," "sealed"
              </Typography>
            </Box>

            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              Example Words: played, arrived, loved, called, traveled, lived,
              used, changed, closed, opened, stayed, rained
            </Typography>
          </Box>
          <img
            style={{
              position: "absolute",
              top: "-30px",
              left: "519px",
              width: "26px",
              height: "53px",
            }}
            src={imagen1}
            alt=""
          />
        </Box>
      </Box>
      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>89</Typography>
      </Box>
    </Stack>
  );
};

export default Page139;
