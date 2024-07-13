import {
  Box,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page55_1.png";
import imagen2 from "../../../../assets/imgBookPages/page55_2.png";
import ModalExercises from "../../../ModalExercises/ModalExercises";

const Page55 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "100%",
          height: "100%",
          paddingX: "42px",
          paddingTop: "34px",
        }}
      >
        <Box
          sx={{
            width: "545px",
            height: "75px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: "24.38px",
              color: "#164773",
              width: "502px",
            }}
          >
            7.- Activity: Complete the Sentences with the Simple Past Tense of
            the Verbs in Brackets
          </Typography>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            gap: "11px",
            marginTop: "41px",
          }}
        >
          <ModalExercises />
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 600,
              lineHeight: "14.63px",
              width: "515px",
            }}
          >
            Instructions: Fill in the blanks with the simple past tense form of
            the two verbs in brackets for each sentence
          </Typography>
        </Box>
        <Box
          sx={{
            width: "543px",
            display: "flex",
            flexDirection: "column",
            gap: "40px",
            marginTop: "34px",
          }}
        >
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>1.</b> It was 7:30 am, and I ___________ (eat) breakfast. I
            usually ___________ (eat) it at 7:00, but I ___________ (be) late
            today.
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>2.</b> Cathy ___________ (enjoy) her family parties, so she
            ___________ (enjoy) her grandmother's birthday meal last afternoon
            and ___________ (eat) too much cake.
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>3.</b> Usually, Harry ___________ (live) only with his parents,
            but last summer his cousin ___________ (live) with them because she
            ___________ (find) a summer job in their town.
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>4.</b> Ali and his friends ___________ (play) football in the
            park yesterday morning. They ___________ (play) there and
            ___________ (have) a great time three or four times a week.
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>5.</b> Gregorio ___________ (be) a taxi driver. But last week he
            ___________ (be) across France because he ___________ (take) a
            holiday.
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            <b>6.</b> In the summer it ___________ (rain) a lot in my country,
            and it ___________ (be) very hot.
          </Typography>
        </Box>
      </Box>
      <img
        style={{
          width: "319px",
          height: "217px",
          position: "absolute",
          bottom: "-5px",
          left: "-1px",
          objectFit: "contain",
        }}
        src={imagen1}
        alt=""
      />
      <img
        style={{
          width: "310px",
          height: "243px",
          position: "absolute",
          bottom: "-1px ",
          right: "-1px",
          objectFit: "contain",
        }}
        src={imagen2}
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>90</Typography>
      </Box>
    </Stack>
  );
};

export default Page55;
