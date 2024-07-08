import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page116_1.png";
import imagen2 from "../../../../assets/imgBookPages/page116_2.jpeg";

export default function Page116() {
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
            marginBottom: "30px",
          }}
        >
          4.- Practice Exercises:
        </h3>

        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "4fr 3fr",
            position: "relative",
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              <Box sx={{}}>
                <ModalExercises />
              </Box>
              <p style={{ fontWeight: "bold" }}>
                Use 'There is/are' to Talk About Your City:
              </p>
            </Box>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <li>
                <span style={{ fontWeight: "bold" }}>1. </span>______ a museum
                in the city center.
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>2. </span>______ several
                schools in my area.
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>3. </span>_______ a big
                shopping mall near the river.
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>4. </span>_______ many
                cafes on Main Street.
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>5. </span>_______ a
                beautiful park next to the library.
              </li>
            </ul>

            <Box sx={{ marginTop: "30px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Box sx={{}}>
                  <ModalExercises />
                </Box>
                <p style={{ fontWeight: "bold" }}>
                  Change the Following Sentences to Negative Form:
                </p>
              </Box>
              <ul
                style={{
                  listStyle: "none",
                  marginLeft: "30px",
                }}
              >
                <li>
                  <span style={{ fontWeight: "bold" }}>1. </span>There is a
                  hospital near the park.
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>2. </span>There are many
                  hotels in the downtown area.
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>3. </span>There is a
                  cinema in my neighborhood.
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>4. </span>There are three
                  banks on this street.
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>5. </span>There is a bus
                  stop in front of my house.
                </li>
              </ul>
            </Box>

            <Box sx={{ marginTop: "30px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Box sx={{}}>
                  <ModalExercises />
                </Box>
                <p style={{ fontWeight: "bold" }}>
                  Create Questions Using 'There is/are':
                </p>
              </Box>
              <ul
                style={{
                  listStyle: "none",
                  marginLeft: "33px",
                }}
              >
                <li>
                  <span style={{ fontWeight: "bold" }}>1. </span>(About a post
                  office)
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>2. </span>(About
                  restaurants in a neighborhood)
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>3. </span>(About a
                  playground for children)
                </li>
              </ul>
            </Box>
          </Box>

          <Box>
            <img
              src={imagen1}
              alt=""
              style={{
                width: "350px",
                height: "250px",
                objectFit: "cover",
                position: "absolute",
                right: -140,
                top: 0,
                transform: "rotate(10deg)",
                border: "6px solid #718EBF",
              }}
            />
            <img
              src={imagen2}
              alt=""
              style={{
                width: "320px",
                height: "200px",
                objectFit: "cover",
                position: "absolute",
                right: -170,
                top: 230,
                transform: "rotate(-10deg)",
                border: "6px solid #718EBF",
              }}
            />
          </Box>
        </Box>

        <Box sx={{ marginTop: "60px" }}>
          <p className="gradiente">Common Mistakes:</p>
        </Box>

        <Box
          style={{
            border: "3px solid #00C938",
            borderRadius: "20px",
            padding: "20px 30px",
            fontWeight: "500",
            marginTop: "20px",
          }}
        >
          <p>
            • Using 'there is' with plural nouns. Remember, use 'there are' for
            plural nouns.
          </p>
          <p>• Forgetting to invert 'is/are' and 'there' in questions.</p>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>53</Typography>
      </Box>
    </Stack>
  );
}
