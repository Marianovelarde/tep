import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page120_1.png";
import imagen2 from "../../../../assets/imgBookPages/page120_2.png";

export default function Page120() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
        fontSize: ".8rem",
        overflow: "hidden",
      }}
    >
      <Box className="bookContainer">
        <Box>
          <h3
            className="blueTitleWBG"
            style={{
              display: "inline-block",
              padding: "10px 30px",
              marginTop: "40px",
            }}
          >
            9.- Pronunciation Exercise: Intonation in Directions
          </h3>

          <p style={{ marginLeft: "20px" }}>
            Practice giving directions with the correct intonation.
          </p>
          <p style={{ marginTop: "30px" }}>
            <span className="bold">1. </span>How can I get to the train station?
          </p>
          <p
            style={{
              marginLeft: "20px",
              marginBottom: "30px",
            }}
          >
            • Go straight, then{" "}
            <svg
              width="24"
              height="25"
              viewBox="0 0 24 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 17.1226L17 7.12256"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M7 7.12256L17 7.12256L17 17.1226"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            turn left at the traffic lights. The station will be{" "}
            <svg
              width="24"
              height="25"
              viewBox="0 0 24 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 7.12256L17 17.1226"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M17 7.12256L17 17.1226L7 17.1226"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            on your right.
          </p>
          <p>
            <span className="bold">2. </span>Where is the nearest restroom?{" "}
          </p>
          <p style={{ marginLeft: "20px" }}>
            • It's{" "}
            <svg
              width="24"
              height="25"
              viewBox="0 0 24 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 17.0586L17 7.05859"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M7 7.05859L17 7.05859L17 17.0586"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            on the second floor,{" "}
            <svg
              width="24"
              height="25"
              viewBox="0 0 24 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 7.05859L17 17.0586"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M17 7.05859L17 17.0586L7 17.0586"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            next to the elevator.
          </p>
        </Box>

        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Box sx={{}}>
              <ModalExercises />
            </Box>
            <h3
              className="blueTitleWBG"
              style={{
                display: "inline-block",
                padding: "15px 30px",
                width: "100%",
              }}
            >
              10.- Reading Activity: Map Reading
            </h3>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 3fr" }}>
            <Box
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <p style={{ marginBottom: "30px" }}>
                Follow directions on a map and answer:
              </p>
              <p>• Where is the post office? </p>
              <p>• Is there a bank on first avenue?</p>
              <p>• Where is the café? </p>
              <p>• How can I get to the library?</p>
            </Box>
            <Box
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
              }}
            >
              <img
                src={imagen1}
                alt=""
                style={{ width: "85%", height: "250px", objectFit: "cover" }}
              />
            </Box>
          </Box>

          <Box>
            <h3 className="blueTitleWithoutBG">
              11.- Speaking Activity: Giving Directions
            </h3>
            <p className="bold" style={{ marginLeft: "25px" }}>
              • Role-play asking for and giving directions.
            </p>
            <img
              src={imagen2}
              alt=""
              style={{
                position: "absolute",
                width: "180px",
                height: "180px",
                objectFit: "cover",
                right: -18,
                bottom: -40,
                borderRadius: "100px",
              }}
            />
          </Box>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>57</Typography>
      </Box>
    </Stack>
  );
}
