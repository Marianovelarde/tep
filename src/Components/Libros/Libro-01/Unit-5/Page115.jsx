import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page115_1.png";

export default function Page115() {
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
        <h3
          className="blueTitleWBG"
          style={{
            display: "inline-block",
            padding: "15px 30px",
            width: "470px",
          }}
        >
          2.- Vocabulary Exercise: Places in the city
        </h3>
        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "10px" }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <p className="bold" style={{ marginBottom: "30px" }}>
              Look at the map. Find the places in the city. Read the names and
              practice
            </p>
            <ul style={{ listStyle: "none" }}>
              <li>
                <span className="bold">1. </span>Park
              </li>
              <li>
                <span className="bold">2. </span>School
              </li>
              <li>
                <span className="bold">3. </span>Hospital
              </li>
              <li>
                <span className="bold">4. </span>Supermarket
              </li>
              <li>
                <span className="bold">5. </span>Library
              </li>
            </ul>
          </Box>

          <Box>
            <img src={imagen1} alt="" style={{ width: "100%" }} />
          </Box>
        </Box>

        <h3
          className="blueTitleWBG"
          style={{
            display: "inline-block",
            padding: "15px 30px",
            width: "470px",
            marginBottom: "30px",
          }}
        >
          3.- Grammar Focus: There is/are
        </h3>

        <p>
          The expressions "there is" and "there are" are used to indicate the
          existence or presence of something, particularly when talking about
          places in a city.
        </p>

        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            marginTop: "20px",
            gap: "40px",
          }}
        >
          <Box style={{ display: "flex", gap: "5px", flexDirection: "column" }}>
            <p className="bold" style={{ marginBottom: "20px" }}>
              2. Usage:
            </p>
            <p>
              <span className="bold">• There is: </span>Used with singular nouns
              or uncountable nouns to talk about one thing or place.
            </p>
            <Box style={{ marginLeft: "20px" }}>
              <p className="bold">• Example:</p>
              <p>There is a library near my house. (singular noun - library)</p>
              <p className="bold">• Example:</p>
              <p>
                There is traffic on the main street. (uncountable noun -
                traffic)
              </p>
            </Box>

            <p style={{ marginTop: "20px" }}>
              <span className="bold">• There are: </span>
              Used with plural nouns to talk about more than one thing or place.
            </p>
            <Box style={{ marginLeft: "20px" }}>
              <p className="bold">• Example:</p>
              <p>There are many parks in the city. (plural noun - parks)</p>
            </Box>
          </Box>

          <Box style={{ display: "flex", gap: "5px", flexDirection: "column" }}>
            <p className="bold" style={{ marginBottom: "20px" }}>
              3. Forming Negative Sentences:
            </p>
            <p>• Add 'not' after 'is' or 'are' to make negative sentences.</p>
            <Box style={{ marginLeft: "20px" }}>
              <p>
                • Negative Example: There is not a supermarket in my
                neighborhood.
              </p>

              <p>
                • Negative Example: There are not any theaters in this area.
              </p>
            </Box>

            <p className="bold" style={{ margin: "20px 0" }}>
              4. Forming Questions:
            </p>
            <p>• Invert 'there' and 'is/are' to ask questions.</p>
            <Box style={{ marginLeft: "20px" }}>
              <p>• Question Example: Is there a cafe on this street?</p>
              <p>• Question Example: Are there any museums downtown?</p>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>52</Typography>
      </Box>
    </Stack>
  );
}
