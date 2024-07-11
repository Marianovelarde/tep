import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page100_1.jfif";
import imagen2 from "../../../../assets/imgBookPages/page100_2.png";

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
      <Box sx={{ width: "90%", margin: "0 auto", paddingTop: "30px" }}>
        <Typography sx={{ fontSize: ".8rem" }}>• Summary:</Typography>
        <Typography
          sx={{
            fontSize: ".8rem",
            margin: "10px 0 20px 0",
            fontWeight: "normal",
          }}
        >
          The use of auxiliary verbs in the simple present is essential for
          negation and question formation, as the main verb alone cannot convey
          these meanings without the help of an auxiliary. The main verb remains
          in its base form, and the auxiliary verb "do" adjusts to fit the
          subject and the sentence type (negative or interrogative).
        </Typography>

        <Box
          sx={{
            backgroundColor: "#FFDA7B",
            padding: "20px 30px 10px 20px",
            borderRadius: "10px",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Box sx={{}}>
              <ModalExercises />
            </Box>
            <Typography sx={{ fontSize: ".8rem" }}>
              Instructions: Write the correct affirmative form of the verb in
              simple present tense.
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: "30px" }}>
            <ul
              style={{
                marginLeft: "20px",
                listStyle: "none",
                fontSize: ".8rem",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <li>
                <span style={{ fontWeight: "bold" }}>1. </span>He __________
                (play) soccer on weekends.
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>2. </span>Cats __________
                (like) to sleep a lot.
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>3. </span>My sister
                __________ (study) French.
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>4. </span>Birds __________
                (fly) in the sky.
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>5. </span>We __________
                (watch) a movie every Friday night.
              </li>
            </ul>

            <img
              src={imagen1}
              alt=""
              style={{
                width: "180px",
                height: "180px",
                objectFit: "cover",
                borderRadius: "100%",
              }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            backgroundColor: "#D9E8FF",
            padding: "20px 30px 10px 20px",
            borderRadius: "10px",
            marginTop: "15px",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Box sx={{}}>
              <ModalExercises />
            </Box>
            <Typography sx={{ fontSize: ".8rem" }}>
              Exercise 2: Negative Sentences
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: ".8rem",
              fontWeight: "normal",
              margin: "10px 20px 0 20px",
            }}
          >
            Instructions: Use "do not" or "does not" to write the correct
            negative form of the verb
          </Typography>

          <ul
            style={{
              marginLeft: "20px",
              listStyle: "none",
              fontSize: ".8rem",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <li>
              <span style={{ fontWeight: "bold" }}>1. </span>I __________ (not,
              eat) meat.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>2. </span>She __________
              (not, go) to the gym regularly
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>3. </span>They __________
              (not, speak) Spanish.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>4. </span>It __________ (not,
              rain) much in the desert.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>5. </span>John __________
              (not, read) books very often.
            </li>
          </ul>
        </Box>
      </Box>

      <Box sx={{ marginTop: "6px" }}>
        <img src={imagen2} alt="" />
        <img src={imagen2} alt="" />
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
