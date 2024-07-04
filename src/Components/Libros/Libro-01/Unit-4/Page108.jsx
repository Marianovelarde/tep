import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page108_1.png";

export default function Page108() {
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
        <Box
          sx={{
            margin: "20px 0 0 0 0",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <h3 className="blueTitleWBG">
            Complete with the corresponding adjective
          </h3>
        </Box>

        <p style={{ fontWeight: "bold", marginBottom: "20px" }}>
          kind, tall, young, cheerful, polite
        </p>

        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          <li>
            <span style={{ fontWeight: "bold" }}>1. </span>My sister is very
            ________; she always helps me with my homework.
          </li>
          <li>
            <span style={{ fontWeight: "bold" }}>2. </span>The ________ man
            offered his seat on the bus to an elderly lady.
          </li>
          <li>
            <span style={{ fontWeight: "bold" }}>3. </span>Our teacher is very
            ________; her classes are always fun.
          </li>
          <li>
            <span style={{ fontWeight: "bold" }}>4. </span>My best friend is
            ________; he is taller than me.
          </li>
          <li>
            <span style={{ fontWeight: "bold" }}>5. </span>The ________ girl in
            my class is only 5 years old.
          </li>
        </ul>

        <Box
          sx={{
            margin: "10px 0 0 0",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <h3 className="blueTitleWBG" style={{ width: "100%" }}>
            14.- Speaking Activity: Introducing Family
          </h3>
        </Box>
        <Box>
          <p style={{ fontWeight: "bold" }}>
            • Practice introducing your family members to a classmate.
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "30px",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -10,
                left: 130,
                width: "310px",
                height: "150px",
                backgroundColor: "#FED98B",
                transform: "rotate(-2deg)",
                zIndex: -1,
                borderRadius: "20px",
              }}
            />
            <img
              src={imagen1}
              alt="couple"
              style={{
                width: "300px",
                height: "150px",
                objectFit: "cover",
                borderRadius: "20px",
              }}
            />
          </div>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              marginTop: "20px",
            }}
          >
            <Box>
              <p>
                <span style={{ color: "#4B8C19", fontWeight: "bold" }}>
                  John:{" "}
                </span>
                Hi Emma, this is my family.
              </p>
              <p>
                <span style={{ color: "#FF6060", fontWeight: "bold" }}>
                  Emma:{" "}
                </span>
                Hello, everyone!
              </p>
              <p>
                <span style={{ color: "#4B8C19", fontWeight: "bold" }}>
                  John:{" "}
                </span>
                This is my mother. Her name is Anne.{" "}
              </p>
              <p>
                <span style={{ color: "#FF6060", fontWeight: "bold" }}>
                  Emma:{" "}
                </span>
                Hello, Anne. Nice to meet you.{" "}
              </p>
              <p>
                <span style={{ color: "#FD6612", fontWeight: "bold" }}>
                  Anne:{" "}
                </span>
                Nice to meet you too, Emma.{" "}
              </p>
              <p>
                <span style={{ color: "#4B8C19", fontWeight: "bold" }}>
                  John:{" "}
                </span>
                And this is my father. He is Bob.
              </p>
              <p>
                <span style={{ color: "#FF6060", fontWeight: "bold" }}>
                  Emma:{" "}
                </span>
                Hello, Bob.{" "}
              </p>
              <p>
                <span style={{ color: "#1814F3", fontWeight: "bold" }}>
                  Bob:{" "}
                </span>
                Hello, Emma.{" "}
              </p>
              <p>
                <span style={{ color: "#4B8C19", fontWeight: "bold" }}>
                  John:{" "}
                </span>
                Over there is my sister. She is Lisa.{" "}
              </p>
              <p>
                <span style={{ color: "#FF6060", fontWeight: "bold" }}>
                  Emma:{" "}
                </span>
                Hi, Lisa!{" "}
              </p>
              <p>
                <span style={{ color: "#9A00F9", fontWeight: "bold" }}>
                  Lisa:{" "}
                </span>
                Hi, Emma!{" "}
              </p>
            </Box>
            <Box>
              <p>
                <span style={{ color: "#4B8C19", fontWeight: "bold" }}>
                  John:{" "}
                </span>
                Lisa has a cat. Its name is Whiskers.
              </p>
              <p>
                <span style={{ color: "#FF6060", fontWeight: "bold" }}>
                  Emma:{" "}
                </span>
                Whiskers is cute!
              </p>
              <p>
                <span style={{ color: "#9A00F9", fontWeight: "bold" }}>
                  Lisa:{" "}
                </span>
                Thank you, Emma.
              </p>
              <p>
                <span style={{ color: "#4B8C19", fontWeight: "bold" }}>
                  John:{" "}
                </span>
                And I have a dog. His name is Max.
              </p>
              <p>
                <span style={{ color: "#FF6060", fontWeight: "bold" }}>
                  Emma:{" "}
                </span>
                Max is a nice dog.
              </p>
              <p>
                <span style={{ color: "#4B8C19", fontWeight: "bold" }}>
                  John:{" "}
                </span>
                Yes, he is. We all like him.
              </p>
              <p>
                <span style={{ color: "#FF6060", fontWeight: "bold" }}>
                  Emma:{" "}
                </span>
                Your family is nice, John.
              </p>
              <p>
                <span style={{ color: "#4B8C19", fontWeight: "bold" }}>
                  John:{" "}
                </span>
                Thank you, Emma.
              </p>
            </Box>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>44</Typography>
      </Box>
    </Stack>
  );
}
