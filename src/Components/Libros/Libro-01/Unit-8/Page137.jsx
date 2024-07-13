import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page137_1.png";
import ModalExercises from "../../../ModalExercises/ModalExercises";

const Page137 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "562px",
          height: "100%",
          margin: "auto",
          paddingTop: "42px",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: "11px",
          }}
        >
          <ModalExercises />
          <Box
            sx={{
              width: "516px",
              height: "93px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#D9E8FF",
              borderRadius: "20px",
            }}
          >
            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: 700,
                lineHeight: "24.38px",
                color: "#164773",
                width: "480px",
                height: "72px",
              }}
            >
              3.- Read the following conversation between two friends discussing
              a party they attended last weekend.
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            width: "540px",
            height: "30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            paddingTop: "22px",
            borderBottom: "4px solid #8988AA",
            paddingBottom: "12px",
          }}
        >
          <Typography
            sx={{ fontSize: "12px", fontWeight: 600, lineHeight: "14.63px" }}
          >
            - Choose 'was' or 'were' to correctly complete the sentences.
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 600, lineHeight: "14.63px" }}
          >
            - Discuss your answers with a partner and practice saying the
            conversation aloud.
          </Typography>
        </Box>
        <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <Box
            sx={{
              width: "427px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              paddingTop: "16px",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#FFB900" }}>Emma:</b> Hey,
              Max! How _________ you? I didn't see you after the party last
              weekend.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#0027FF" }}>Max:</b> Hi,
              Emma! I ________ fine, thanks. I ________ just a bit tired, so I
              left early. How ___ the end of the party?{" "}
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#FFB900" }}>Emma:</b> It
              __________ amazing! There ___________ so many people dancing. The
              music _____________ great, wasn't it?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#0027FF" }}>Max:</b> Oh, it
              definitely ____________. And the food __________ delicious. ___
              there any more of those cupcakes when I left?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#FFB900" }}>Emma: </b> Yes,
              there ______________. You missed the chocolate fountain they
              brought out later. It ______________ a hit!
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#0027FF" }}>Max:</b> That
              sounds like it _______________ fun. By the way, ______________
              Lucy and Joe there? I didn't get a chance to see them.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#FFB900" }}>Emma:</b> They
              ___! They ___ wearing matching costumes. Very funny! Everyone ___
              talking about it.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#0027FF" }}>Max:</b> Sounds
              like I ___ missing out after I left. Let's make sure we both stay
              until the end next time!
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#FFB900" }}>Emma:</b> Agreed!
              It ___ a night to remember
            </Typography>
          </Box>
        </Box>
      </Box>
      <img
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "630px",
          height: "312px",
          objectFit: "contain",
          transform: "translate(0px,43px)",
        }}
        src={imagen1}
        alt=""
      />
      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>83</Typography>
      </Box>
    </Stack>
  );
};

export default Page137;
