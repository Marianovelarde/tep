import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import imagenFondo from "../../../../assets/imgBookPages/page50_1.png";
import imagen1 from "../../../../assets/imgBookPages/page50_2.png";
import imagen2 from "../../../../assets/imgBookPages/page50_3.png";
import imagen3 from "../../../../assets/imgBookPages/page50_4.png";

const Page50 = () => {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: 1,
        position: "relative",
        backgroundImage: `url(${imagenFondo})`,
      }}
    >
      <Box
        sx={{
          width: "198px",
          height: "41px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          top: "46px",
          left: "36px",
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
          9.- Reading
        </Typography>
      </Box>

      <Box
        sx={{
          maxWidth: "266px",
          maxHeight: "339px",
          bgcolor: "#DAF4FF",
          borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "19px",
          padding: "33px 17px 33px 17px",
          position: "absolute",
          top: "127px",
          left: "45px",
        }}
      >
        <img style={{ width: "228px", height: "104px" }} src={imagen1} alt="" />
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 400,
            lineHeight: "14.63px",
            width: "232px",
            height: "150px",
          }}
        >
          <b style={{ fontWeight: 600 }}>1. AMY:</b> I went to the new outlet
          mall this Saturday. They had a variety of stores, but I spent most of
          my time in a boutique. They're having an end-of-season sale, and I
          found some great deals on summer clothes. It's always exciting to find
          a beautiful dress at half the price. I also picked up a couple of gift
          cards for my friends' upcoming birthdays.
        </Typography>
      </Box>

      <Box
        sx={{
          maxWidth: "268px",
          maxHeight: "289.48px",
          bgcolor: "#DAF4FF",
          borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "19px",
          padding: "17px",
          position: "absolute",
          top: "133px",
          left: "335px",
        }}
      >
        <img
          style={{ width: "227px", height: "86.48px" }}
          src={imagen2}
          alt=""
        />
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 400,
            lineHeight: "14.63px",
            width: "234px",
            height: "150px",
          }}
        >
          <b style={{ fontWeight: 600 }}>2. BRIAN:</b> BRIAN: I'm not really
          into shopping, but I had to get a new charger for my phone, so I
          stopped by the electronics store at Parkside Mall. To my surprise,
          they were also selling fitness bands. I ended up buying one since I've
          been wanting to track my workouts. The tech store is next to a
          bookshop, where I usually check out the latest novels. Maybe next
          time.
        </Typography>
      </Box>

      <Box
        sx={{
          maxWidth: "307.55px",
          maxHeight: "324.05px",
          bgcolor: "#DAF4FF",
          borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "19px",
          padding: "33px 17px 33px 17px",
          position: "absolute",
          top: "494px",
          left: "181px",
        }}
      >
        <img
          style={{ width: "273.11px", height: "104.05px" }}
          src={imagen3}
          alt=""
        />
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 400,
            lineHeight: "14.63px",
            width: "273.55px",
            height: "135px",
          }}
        >
          <b style={{ fontWeight: 600 }}>3. CLARA:</b> Yesterday was my little
          sister's birthday, and she wanted a new backpack for school. We went
          to several stores, but she couldn't find one she liked. Finally, at a
          small shop downtown, she found a purple backpack with cartoon
          characters on it. She was so happy! On our way home, we stopped for
          ice cream to celebrate her birthday.
        </Typography>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>77</Typography>
      </Box>
    </Stack>
  );
};

export default Page50;
