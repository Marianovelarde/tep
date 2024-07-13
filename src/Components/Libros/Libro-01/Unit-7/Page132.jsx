import {
  Box,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page132_1.png";
import imagen2 from "../../../../assets/imgBookPages/page132_2.png";
import imagen3 from "../../../../assets/imgBookPages/page132_3.png";
import imagen4 from "../../../../assets/imgBookPages/page132_4.png";
import ModalExercises from "../../../ModalExercises/ModalExercises";

const Page132 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "605px",
          height: "130px",
          marginLeft: "25px",
          marginTop: "42px",
          display: "flex",
        }}
      >
        <Box sx={{ height: "100%", width: "100%" }}>
          <Box
            sx={{
              width: "302px",
              minHeight: "41px",
              bgcolor: "#D9E8FF",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              marginLeft: "11px",
            }}
          >
            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: 700,
                lineHeight: "24.38px",
                marginLeft: "36px",
                height: "24px",
                color: "#164773",
              }}
            >
              1.- A Pair Work
            </Typography>
          </Box>
          <ul
            style={{
              fontSize: "8px",
              height: "38px",
              marginTop: "31px",
              padding: "0",
              marginLeft: "15px",
            }}
          >
            <li>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                With a partner, discuss the following questions:
                <br /> Have you ever gone window shopping?
              </Typography>
            </li>
          </ul>
        </Box>
        <img
          style={{ width: "283.5px", height: "129.5px" }}
          src={imagen1}
          alt=""
        />
      </Box>
      <Box
        sx={{
          width: "100%",
          marginLeft: "36px",
          display: "flex",
          alignItems: "center",
          marginTop: "30px",
        }}
      >
        <ModalExercises />
        <Box
          sx={{
            width: "256px",
            minHeight: "41px",
            bgcolor: "#D9E8FF",
            borderRadius: "20px",
            display: "flex",
            alignItems: "center",
            marginLeft: "3px",
          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: "24.38px",
              marginLeft: "18px",
              height: "24px",
              color: "#164773",
            }}
          >
            2.- Speak up!
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          backgroundImage: `url(${imagen4})`,
          width: "458.97px",
          height: "289.55px",
          marginLeft: "114.46px",
          marginTop: "27px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: "377px",
            height: "255.9px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-evenly",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b style={{ fontWeight: 600, fontSize: "12px" }}>Max:</b> "Oh no, my
            shirts are pink!"
          </Typography>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 400,
              lineHeight: "14.63px",
              textAlign: "center",
            }}
          >
            <b style={{ fontWeight: 600, fontSize: "12px" }}>Sam:</b> "Sorry,
            it's my red sock. It's new. Your shirts and my sock are in the
            machine."
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b style={{ fontWeight: 600, fontSize: "12px" }}>Max:</b> "It's
            okay, Sam. Are these your pink clothes?"
          </Typography>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 400,
              lineHeight: "14.63px",
              textAlign: "center",
            }}
          >
            <b style={{ fontWeight: 600, fontSize: "12px" }}>Sam:</b> "Yes,
            they're mine. Your shirts are with them. I can help fix this."
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b style={{ fontWeight: 600, fontSize: "12px" }}>Max:</b> "Thank
            you, Sam. Let's try to wash them again."
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b style={{ fontWeight: 600, fontSize: "12px" }}>Sam:</b> "Next
            time, I will remember my red sock."
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b style={{ fontWeight: 600, fontSize: "12px" }}>Max:</b> "Next
            time, we check all clothes before we wash."
          </Typography>
        </Box>
      </Box>

      <img
        style={{
          width: "200.09px",
          height: "317.66px",
          position: "absolute",
          left: "104.83px",
          bottom: "-5px",
          objectFit: "contain",
        }}
        src={imagen2}
        alt=""
      />
      <img
        style={{
          width: "255.29px",
          height: "423.89px",
          position: "absolute",
          left: "315.24px",
          bottom: "-45.20px",
          objectFit: "contain",
        }}
        src={imagen3}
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>71</Typography>
      </Box>
    </Stack>
  );
};

export default Page132;
