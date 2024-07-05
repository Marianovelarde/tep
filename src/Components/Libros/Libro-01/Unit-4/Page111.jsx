import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page111_1.png";
import imagen2 from "../../../../assets/imgBookPages/page111_2.png";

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
        <p style={{ marginBottom: "30px" }}>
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
          <Box style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: -12,
                left: -12,
                width: "350px",
                height: "230px",
                backgroundColor: "#FED98B",
                transform: "rotate(-3deg)",
                zIndex: -1,
                borderRadius: "20px",
              }}
            />
            <img
              src={imagen1}
              alt=""
              style={{
                width: "320px",
                height: "200px",
                objectFit: "cover",
                borderRadius: "20px",
              }}
            />
          </Box>
        </Box>

        <p style={{ margin: "30px 0" }}>
          When practicing these sounds, pay attention to how your mouth and lips
          move. For the /f/ sound, the upper teeth gently touch the lower lip,
          and air is pushed out. For the /v/ sound, the vocal cords vibrate as
          the air is expelled
        </p>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -8,
              left: 70,
              width: "80%",
              height: "250px",
              backgroundColor: "#FED98B",
              transform: "rotate(-3deg)",
              zIndex: -1,
              borderRadius: "20px",
            }}
          />
          <img
            src={imagen2}
            alt=""
            style={{
              width: "80%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "20px",
            }}
          />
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
