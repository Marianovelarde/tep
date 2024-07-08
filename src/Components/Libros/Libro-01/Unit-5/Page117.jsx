import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page117_1.jpeg";
import imagen2 from "../../../../assets/imgBookPages/page117_2.jpeg";

export default function Page117() {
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
        <h3
          className="blueTitleWBG"
          style={{
            display: "inline-block",
            padding: "15px 30px",
            marginBottom: "20px",
          }}
        >
          5.- Pronunciation Exercise: Vowel Sounds
        </h3>

        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "4fr 2fr",
            position: "relative",
            gap: "20px",
          }}
        >
          <Box
            sx={{
              marginBottom: "20px",
            }}
          >
            <p style={{ fontWeight: "bold", marginBottom: "20px" }}>
              • Practice: "school" (/uː/), "bus" (/ʌ/).
            </p>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "3px",
              }}
            >
              <li>
                <span style={{ fontWeight: "bold" }}>1. </span>"Street" (/iː/) -
                similar to the sound in "meet" or "fleet"
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>2. </span>"Market" (/ɑː/) -
                similar to the sound in "car" or "far"
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>3. </span>"Office" (/ɒ/) -
                similar to the sound in "lot" or "top"
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>4. </span>"Taxi" (/æ/) -
                similar to the sound in "cat" or "bat"
              </li>
            </ul>
          </Box>
          <Box>
            <img
              src={imagen1}
              alt=""
              style={{
                width: "100%",
                height: "100px",
                objectFit: "cover",
              }}
            />
          </Box>
        </Box>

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
              marginTop: "0",
            }}
          >
            6.- Reading Activity: Short Passage on a Town
          </h3>
        </Box>
        <p style={{ marginBottom: "20px" }}>
          • Read about a small town and answer: What is the town famous for? How
          many schools are there?
        </p>

        <Box
          sx={{
            backgroundColor: "#D9E8FF",
            padding: "20px",
            borderRadius: "20px",
          }}
        >
          <img
            src={imagen2}
            alt=""
            style={{ width: "100%", height: "270px", marginBottom: "20px" }}
          />
          <p style={{ fontWeight: "600", fontStyle: "italic" }}>
            Welcome to Green Valley, a small and quiet town in the countryside.
            Green Valley is famous for its beautiful nature. There are many
            trees and a big lake where people can fish and swim. The town has a
            long history and a famous old church that is 100 years old. In Green
            Valley, there are two schools. One is near the church, and the other
            is by the lake. People in Green Valley are friendly and they like to
            help each other. Every year, many tourists come to see the nature
            and the old church.
          </p>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>54</Typography>
      </Box>
    </Stack>
  );
}
