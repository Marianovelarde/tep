import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import volume from "../../../../assets/imgBookPages/blueVolume.png";
import imagen1 from "../../../../assets/imgBookPages/page49_1.png";
const Page49 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "576px",
          height: "100%",
          paddingTop: "40px",
          margin: "auto",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "30px",
            display: "flex",
            alignItems: "center",
            gap: "11px",
          }}
        >
          <ModalExercises />
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 600,
              lineHeight: "14.63px",
              height: "30px",
            }}
          >
            Complete the conversations with the correct words in parentheses.
            Then practice with a partner.
          </Typography>
        </Box>

        <Box
          sx={{
            width: "518px",
            height: "282px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            marginTop: "33px",
            paddingLeft: "39px",
          }}
        >
          <Box sx={{ width: "100%", height: "60px" }}>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600 }}>1.</b> A: Are these ______ (your /
              yours) sunglasses, Marcus?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              B: No, they’re not ______ (my / mine). Maybe they belong to Ethan.
              ______ (His / Your) sunglasses are always designer brand.
            </Typography>
          </Box>
          <Box sx={{ width: "100%", height: "60px" }}>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600 }}>2.</b> A: ______ (Whose / Yours)
              jacket is this on the chair? Is it Ben's and Jerry's?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              B: No, it’s not ______ (their / theirs). ______ (Their / Theirs)
              are usually much larger and have a sports team logo on them.{" "}
            </Typography>
          </Box>
          <Box sx={{ width: "100%", height: "45px" }}>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600 }}>3.</b> A: This isn’t ______ (my /
              mine) scarf. Is it ______ (your / yours)?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              B: No, it’s not ______ (my / mine). Ask Olivia. Maybe it’s ______
              (her / hers).
            </Typography>
          </Box>
          <Box sx={{ width: "100%", height: "45px" }}>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600 }}>4.</b> A: Hey! These aren’t ______
              (our / ours) boots!
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              B: You’re right. ______ (Our / Ours) are next to the coat rack.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "11px",
            width: "100%",
            paddingLeft: "2px",
            marginTop: "36px",
          }}
        >
          <ModalExercises />
          <Box
            sx={{
              width: "198px",
              minHeight: "41px",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#D9E8FF",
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
              8.- Listening
            </Typography>
          </Box>
          <img style={{ width: "18px", height: "18px" }} src={volume} alt="" />
        </Box>

        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 400,
            lineHeight: "14.63px",
            width: "526px",
            marginX: "auto",
            marginTop: "29px",
          }}
        >
          You will hear a short description of six people and what they are
          wearing. Each person is described for approximately 15 to 20 seconds.
          As you listen, write down the number you hear next to the correct
          person's name
        </Typography>

        <Box
          sx={{
            width: "576px",
            height: "264px",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <img
            style={{ width: "280.73px", height: "239.8px" }}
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>76</Typography>
      </Box>
    </Stack>
  );
};

export default Page49;
