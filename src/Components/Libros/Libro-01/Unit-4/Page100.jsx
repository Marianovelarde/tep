import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page99_1.png";

export default function Page99() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
      }}
    >
      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Typography>• Summary:</Typography>
        <Typography>
          The use of auxiliary verbs in the simple present is essential for
          negation and question formation, as the main verb alone cannot convey
          these meanings without the help of an auxiliary. The main verb remains
          in its base form, and the auxiliary verb "do" adjusts to fit the
          subject and the sentence type (negative or interrogative).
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>37</Typography>
      </Box>
    </Stack>
  );
}
