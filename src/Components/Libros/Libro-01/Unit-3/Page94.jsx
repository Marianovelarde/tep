import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page94_1.png";

const Page94 = () => {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        position: "relative",
        border: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          width: "553px",
          height: "41px",
          marginLeft: "33px",
          bgcolor: "#D9E8FF",
          borderRadius: "20px",
          marginTop: "44px",
        }}
      >
        <Typography
          sx={{
            fontSize: "20px",
            fontWeight: 700,
            color: "#164773",
            marginLeft: "35px",
            marginTop: "7px",
          }}
        >
          8.- Vocabulary Exercise: foods and Frequency
        </Typography>
      </Box>

      <ul
        style={{
          width: "553.32px",
          height: "75px",
          padding: "0px",
          marginLeft: "54px",
          marginTop: "27px",
          fontSize: "6px",
        }}
      >
        <li>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            Read each sentence carefully and think about how frequently each
            food item is mentioned as being consumed. Then, underline the adverb
            of frequency that best completes each sentence. Remember, there are
            no right or wrong answers, as eating habits vary from person to
            person, but try to choose the most appropriate adverb based on the
            context given.
          </Typography>
        </li>
      </ul>

      <Box
        sx={{
          width: "495.7px",
          height: "234px",
          marginLeft: "67.15px",
          marginTop: "30.64px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          <b style={{ fontWeight: 700, fontSize: "12px" }}>1. Apples:</b> "I{" "}
          <b>always / usually / sometimes</b> eat an apple a day because they
          are healthy and delicious."
        </Typography>
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          <b style={{ fontWeight: 700, fontSize: "12px" }}>2. Lasagna:</b> "We{" "}
          <b>often / sometimes / rarely</b> have lasagna for dinner, mostly on
          special family gatherings."
        </Typography>
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          <b style={{ fontWeight: 700, fontSize: "12px" }}>3. Orange Juice:</b>{" "}
          "She <b>never / rarely / usually</b> drinks orange juice in the
          morning, preferring water or tea instead."
        </Typography>
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          <b style={{ fontWeight: 700, fontSize: "12px" }}>4. Spinach:</b> "He{" "}
          <b>always / often / occasionally</b> adds spinach to his smoothies for
          extra nutrients."
        </Typography>
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          <b style={{ fontWeight: 700, fontSize: "12px" }}>
            5. Chocolate Cake:
          </b>{" "}
          "They <b>always / sometimes / rarely</b> indulge in chocolate cake,
          only on very special occasions."
        </Typography>
      </Box>

      <img
        style={{
          width: "386px",
          height: "257px",
          marginLeft: "122px",
          marginTop: "53.64px",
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>28</Typography>
      </Box>
    </Stack>
  );
};

export default Page94;
