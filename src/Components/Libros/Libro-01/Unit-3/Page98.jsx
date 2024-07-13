import {
  Stack,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page98_1.png";

const Page98 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        component="div"
        sx={{
          width: "454px",
          minHeight: "41px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          marginTop: "59px",
          marginLeft: "33px",
        }}
      >
        <Typography
          sx={{
            ml: "40.82px",
            fontWeight: 700,
            fontSize: "20px",
            color: "#164773",
          }}
        >
          2.- Grammar Exercise: Making Orders
        </Typography>
      </Box>

      <ul
        style={{
          marginTop: "20px",
          marginBottom: "24px",
          marginLeft: "65px",
          width: "309px",
          height: "15px",
          padding: "0px",
        }}
      >
        <li style={{ fontSize: "10px" }}>
          <Typography sx={{ fontWeight: 600, fontSize: "12px" }}>
            Read the following sentences. Practice
          </Typography>
        </li>
      </ul>

      <Box
        component="div"
        sx={{
          display: "flex",
          width: "562px",
          height: "354px",
          justifyContent: "space-between",
          marginLeft: "45px",
        }}
      >
        <Box
          component="span"
          sx={{
            width: "318px",
            height: "354px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "start",
          }}
        >
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>1.</b> I <b>would</b> like a ham sandwich, please.
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>2.</b> Could I have <b>an</b> iced tea?{" "}
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>3.</b> May I get <b>a</b> latte with almond milk?{" "}
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>4.</b> I'll have <b>the</b> Caesar salad, please.{" "}
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>5.</b> Can I get <b>a</b> slice of cheesecake <b>and</b> a
            cappuccino?
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>6.</b> I'd like <b>to try the</b> vegetarian pizza, please.
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>7.</b> Could you bring me <b> a bottle of</b> sparkling water?
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>8.</b> I'll take <b>two</b> blueberry muffins, please.
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>9.</b> Can I have <b>a</b> bagel with cream cheese <b>and</b> a
            black coffee?{" "}
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>10.</b> I would like <b>a</b> chocolate croissant, please.
          </Typography>
        </Box>
        <img style={{ width: "228px", height: "354px" }} src={imagen1} alt="" />
      </Box>

      <Box
        component="div"
        sx={{
          width: "523px",
          minHeight: "41px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          marginLeft: "33px",
          marginTop: "47px",
        }}
      >
        <Typography
          sx={{
            ml: "35px",
            fontWeight: 700,
            fontSize: "20px",
            color: "#164773",
          }}
        >
          3.- Pronunciation Exercise: Polite Requests
        </Typography>
      </Box>

      <ul
        style={{
          width: "417px",
          height: "15px",
          marginLeft: "60px",
          marginTop: "30px",
          padding: "0px",
          marginBottom: "0px",
        }}
      >
        <li style={{ fontSize: "8px" }}>
          <Typography sx={{ fontWeight: 400, fontSize: "12px" }}>
            Practice saying: "Could I get a slice of cake?" Notice the
            intonation.
          </Typography>
        </li>
      </ul>

      <Box
        component="div"
        sx={{
          width: "523px",
          minHeight: "41px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          marginTop: "51px",
          marginLeft: "33px",
        }}
      >
        <Typography
          sx={{
            ml: "35px",
            fontWeight: 700,
            fontSize: "20px",
            color: "#164773",
          }}
        >
          4.- Speaking Activity: Role-Play Café Scene
        </Typography>
      </Box>
      <ul
        style={{
          width: "417px",
          height: "15px",
          marginLeft: "60px",
          marginTop: "30px",
          padding: "0px",
          marginBottom: "0px",
        }}
      >
        <li style={{ fontSize: "8px" }}>
          <Typography sx={{ fontWeight: 400, fontSize: "12px" }}>
            Role-play ordering at a café with a partner.
          </Typography>
        </li>
      </ul>

      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>32</Typography>
      </Box>
    </Stack>
  );
};

export default Page98;
