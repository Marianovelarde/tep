import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import image1 from "../../../../assets/imgBookPages/page14_1.png";
import image2 from "../../../../assets/imgBookPages/page14_2.png";
import image3 from "../../../../assets/imgBookPages/page14_3.png";
import image4 from "../../../../assets/imgBookPages/page14_4.png";
import image5 from "../../../../assets/imgBookPages/page14_5.png";
import volume from "../../../../assets/imgBookPages/volume.png";
import ModalExercises from "../../../ModalExercises/ModalExercises";

const Page14 = () => {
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
        component="div"
        sx={{
          width: "576px",
          minHeight: "45px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          marginLeft: "27px",
          marginTop: "31px",
        }}
      >
        <Typography
          sx={{
            ml: "26px",
            fontWeight: 700,
            fontSize: "20px",
            color: "#164773",
          }}
        >
          11.- Listening Exercise: Numbers and Objects
        </Typography>
      </Box>

      <Box
        sx={{
          height: "28px",
          width: "100%",
          display: "flex",
          marginLeft: "32px",
          marginTop: "17px",
        }}
      >
        <ModalExercises />
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 700,
            width: "468px",
            marginLeft: "12px",
            lineHeight: "14.63px",
          }}
        >
          Listen to a list of items in a store. Write down the number of each
          item mentioned.
        </Typography>
        <img style={{ width: "18px", height: "18px" }} src={volume} alt="" />
      </Box>

      <Box sx={{ position: "relative", top: "65px", left: "187px" }}>
        <img
          style={{ transform: "translate(19px,-20px)", position: "absolute" }}
          src={image3}
          alt=""
        />
        <img style={{ width: "296px", height: "564px" }} src={image4} alt="" />
        <Typography
          sx={{
            fontSize: "24px",
            fontWeight: 400,
            fontFamily: "Architects Daughter",
            position: "absolute",
            top: "20px",
            widht: "48px",
            left: "124px",
          }}
        >
          List
        </Typography>
        <img
          style={{ position: "absolute", left: "26px", top: "86px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "125px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "164px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "203px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "242px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "281px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "320px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "359px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "398px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "437px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "476px" }}
          src={image5}
          alt=""
        />
        <img
          style={{ position: "absolute", left: "26px", top: "515px" }}
          src={image5}
          alt=""
        />
      </Box>

      <img
        style={{
          position: "absolute",
          right: "0",
          top: "154px",
          width: "205px",
          height: "307.5px",
          objectFit: "cover",
        }}
        src={image1}
        alt=""
      />
      <img
        style={{
          position: "absolute",
          left: "0",
          top: "389px",
          height: "493px",
          width: "236px",
          objectFit: "contain",
        }}
        src={image2}
        alt=""
      />

      <Typography
        sx={{
          fontSize: "12px",
          fontWeight: 600,
          position: "absolute",
          bottom: "9px",
          marginLeft: "308.5px",
        }}
      >
        19
      </Typography>
    </Stack>
  );
};

export default Page14;
