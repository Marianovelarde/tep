import { Stack, Box } from "@mui/material";
import imagen1 from "../../../../assets/ImgLibro1/Unit-2/ImgApple.png";
import imagen2 from "../../../../assets/ImgLibro1/Unit-2/ImgCat.png";
import imagen3 from "../../../../assets/ImgLibro1/Unit-2/ImgDog.png";
import imagen4 from "../../../../assets/ImgLibro1/Unit-2/ImgChair.png";

export default function Page91() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWithoutBG" style={{ textAlign: "center" }}>
          REAL-LIFE ENGLISH
        </h3>

        <h3 className="blueTitleWBG">
          Describing a photo: saying where things are
        </h3>

        <p style={{ marginBottom: "30px" }}>
          <span style={{ fontWeight: "bold" }}>
            1. Start with Basic Prepositions:
          </span>
          Focus on easy-to-understand prepositions like:
        </p>

        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <img
              src={imagen1}
              alt=""
              style={{ width: "100%", objectFit: "cover" }}
            />
            <p>
              <span className="bold">• "On": </span>Something is on top of
              something else.
            </p>
            <p
              style={{
                fontWeight: "bold",
                border: "2px solid #00C938",
                borderRadius: "20px",
                padding: "10px",
              }}
            >
              Example: "The book is on the table."
            </p>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <img
              src={imagen2}
              alt=""
              style={{ width: "100%", objectFit: "cover" }}
            />
            <p>
              <span className="bold">• "In": </span>Something is inside
              something else.
            </p>
            <p
              style={{
                fontWeight: "bold",
                border: "2px solid #00C938",
                borderRadius: "20px",
                padding: "10px",
              }}
            >
              Example: "The cat is in the box."
            </p>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <img
              src={imagen3}
              alt=""
              style={{ width: "100%", objectFit: "cover" }}
            />
            <p>
              <span className="bold">• "Under": </span>Something is below
              something else.
            </p>
            <p
              style={{
                fontWeight: "bold",
                border: "2px solid #00C938",
                borderRadius: "20px",
                padding: "10px",
              }}
            >
              Example: "The dog is under the table."
            </p>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <img
              src={imagen4}
              alt=""
              style={{ width: "100%", objectFit: "cover" }}
            />
            <p>
              <span className="bold">• "Next to": </span>Something is beside
              something else.
            </p>
            <p
              style={{
                fontWeight: "bold",
                border: "2px solid #00C938",
                borderRadius: "20px",
                padding: "10px",
              }}
            >
              Example: "The chair is next to the door."
            </p>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <Box>
            <p>
              <span className="bold">2. Use Simple Sentences: </span>Keep
              sentences short and clear.
            </p>
            <p className="bold">Example: "The lamp is on the table."</p>
          </Box>
          <p>
            <span className="bold">3. Describe Obvious Things: </span>
            Focus on the most noticeable objects in the photo.
          </p>
          <p>
            <span className="bold">4. Avoid Complex Relationships: </span>
            At this level, it's better to avoid complicated spatial descriptions
            like <span className="bold">"across from" </span>or
            <span className="bold"> "between."</span>
          </p>
          <p>
            <span className="bold">5. Practice with Familiar Objects: </span>
            Use objects and settings that are familiar to the learner.
          </p>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">20</p>
      </Box>
    </Stack>
  );
}
