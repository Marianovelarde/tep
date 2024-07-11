import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page104_1.jfif";
import imagen2 from "../../../../assets/imgBookPages/page104_2.jfif";
import imagen3 from "../../../../assets/imgBookPages/page104_3.png";

export default function Page104() {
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
            margin: "20px 0",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <h3 className="blueTitleWBG">
            10.- Fill in the blank with the corresponding family member
          </h3>
        </Box>

        <Box
          sx={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px" }}
        >
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
            }}
          >
            <li>
              <span style={{ fontWeight: "bold" }}>1. </span>The brother of my
              mother is my ________________.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>2. </span>The daughter of my
              aunt is my __________________.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>3. </span>The husband of my
              mother is my _________________.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>4. </span>The wife of my
              father's son is my __________________.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>5. </span>The children of my
              uncle are my __________________.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>6. </span>The sister of my
              father is my __________________.
            </li>
          </ul>
          <Box
            sx={{
              display: "flex",
              gap: "20px",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src={imagen1}
              alt=""
              style={{
                width: "80px",
                height: "250px",
                objectFit: "cover",
                borderRadius: "50px",
                boxShadow: "3px 4px 0 2px rgba(255, 218, 123, 1)",
              }}
            />
            <img
              src={imagen2}
              alt=""
              style={{
                width: "80px",
                height: "250px",
                objectFit: "cover",
                borderRadius: "50px",
                boxShadow: "3px 4px 0 2px rgba(255, 218, 123, 1)",
              }}
            />
          </Box>
        </Box>

        <h3 className="blueTitleWBG" style={{ width: "500px" }}>
          11.- Pronunciation Exercise: Vowel Sounds
        </h3>

        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p>
              Here are some family-related words to practice the sounds /ɔː/ and
              /ʌ/:
            </p>
            <Box>
              <p>For /ɔː/:</p>
              <p>• Daughter (dɔː-tər)</p>
              <p>• Law (as in mother-in-law) (lɔː)</p>
            </Box>
            <Box>
              <p>For /ʌ/: </p>
              <p>• Uncle (ʌŋ-kəl)</p>
              <p>• Cousin (ˈkʌz-ɪn)</p>
              <p>• Husband (ˈhʌz-bənd)</p>
              <p>• Love (as in the love for family) (lʌv)</p>
            </Box>
            <p>
              Practice saying these words out loud to improve your pronunciation
              of the /ɔː/ and /ʌ/ sounds.
            </p>
          </Box>
          <Box>
            <img
              src={imagen3}
              alt="family"
              style={{
                width: "250px",
                height: "100%",
                objectFit: "cover",
                boxShadow: "8px 8px 0 2px rgba(217, 232, 255, 1)",
                borderRadius: "10px",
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>41</Typography>
      </Box>
    </Stack>
  );
}
