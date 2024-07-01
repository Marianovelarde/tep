import { Box, List, ListItem, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page93_1.png";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";

export default function Page93() {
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
          minHeight: "41px",
          width: "90%",
          margin: "35px auto 0 auto",
        }}
      >
        <Typography
          sx={{
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            fontWeight: "700",
            fontSize: "1.1rem",
            color: "#164773",
            width: "330px",
            padding: "10px 30px",
            textAlign: "center",
          }}
        >
          3.- READING: MEALS OF THE DAY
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>27</Typography>
      </Box>
    </Stack>
  );
}
