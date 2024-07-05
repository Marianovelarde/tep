import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page109_1.png";

export default function Page111() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
        fontSize: ".8rem",
      }}
    >
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">
          17.- Pronunciation Exercise: Consonant Sounds
        </h3>
        <p>
          Practicing the /f/ and /v/ sounds is crucial for clear pronunciation,
          especially in words like "photo" and "video." Here are five words for
          each sound, with the /f/ and /v/ sounds highlighted:
        </p>

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 2fr" }}>
          <Box>
            <Box>
              <p style={{ fontWeight: "bold" }}>For the /f/ sound:</p>
              <ul style={{ listStyle: "none" }}>
                <li>
                  <span style={{ fontWeight: "bold" }}>1. </span>Face
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>2. </span>Farm
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>3. </span>Fish
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>4. </span>Five
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>5. </span>Funny
                </li>
              </ul>
            </Box>
            <Box>
              <p>For the /v/ sound: </p>
              <ul style={{ listStyle: "none" }}>
                <li>1. Voice</li>
                <li>2. Visit</li>
                <li>3. Very</li>
                <li>4. Village</li>
                <li>5. Violet</li>
              </ul>
            </Box>
          </Box>
          <Box></Box>
        </Box>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>47</Typography>
      </Box>
    </Stack>
  );
}
