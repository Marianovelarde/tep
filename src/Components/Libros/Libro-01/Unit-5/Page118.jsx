import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page118_1.jpeg";

export default function Page118() {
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
            7.- Writing Exercise: My Neighborhood
          </h3>
        </Box>

        <p>
          • Describe where you live: think about the place where you live, what
          makes it special? write a short description talking about the most
          representative places in your town or neighborhood: "In my
          neighborhood, there is a ..."
        </p>

        <p className="bold" style={{ marginTop: "10px" }}>
          Ask About and Say Where Places Are: giving directions
        </p>

        <h3
          className="blueTitleWBG"
          style={{
            display: "inline-block",
            padding: "15px 30px",
            marginTop: "40px",
          }}
        >
          8.- Ask About and Say Where Places Are: giving directions
        </h3>

        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}
        >
          <Box
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <p className="bold" style={{ marginBottom: "20px" }}>
              Grammar Exercise: giving directions
            </p>
            <p className="bold" style={{ marginBottom: "20px" }}>
              Key Phrases for Asking Directions:
            </p>
            <p>
              <span className="bold">• How can I get to...?: </span>Used to ask
              for directions to a specific place.
            </p>
            <p style={{ marginLeft: "30px" }}>
              • Example: How can I get to the post office?
            </p>
            <p>
              <span className="bold">• Where is...?: </span>Used to inquire
              about the location of a place.
            </p>
            <p style={{ marginLeft: "30px" }}>
              • Example: Where is the nearest pharmacy?
            </p>
            <p className="bold" style={{ margin: "20px 0" }}>
              Key Phrases for Giving Directions:
            </p>
            <p>
              <span className="bold">• Go straight: </span>Continue in the same
              direction.
            </p>
            <p style={{ marginLeft: "30px" }}>
              • Response: Go straight and you will see it on your left.
            </p>
            <p>
              <span className="bold">• Turn left/right: </span>Change direction
              to the left or right.
            </p>
            <p style={{ marginLeft: "30px" }}>
              • Response: Turn right at the traffic lights, then go straight.
            </p>
          </Box>
          <Box>
            <img
              src={imagen1}
              alt=""
              style={{
                width: "100%",
                height: "400px",
                objectFit: "cover",
                marginBottom: "30px",
              }}
            />
            <p>
              <span className="bold">• It's on the left/right: </span>The
              location is on your left or right side.
            </p>
            <p style={{ marginLeft: "30px", marginTop: "10px" }}>
              • Response: It's on the right, just past the library.
            </p>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>55</Typography>
      </Box>
    </Stack>
  );
}
