import { Box, Stack, Typography } from "@mui/material";
import Sound from "../../../../Icons/Sound";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page123_1.png";
import imagen2 from "../../../../assets/imgBookPages/page123_2.png";
import imagen3 from "../../../../assets/imgBookPages/page123_3.png";
import imagen4 from "../../../../assets/imgBookPages/page123_4.png";
import imagen5 from "../../../../assets/imgBookPages/page123_5.png";
import imagen6 from "../../../../assets/imgBookPages/page123_6.png";
import imagen7 from "../../../../assets/imgBookPages/page123_7.png";
import imagen8 from "../../../../assets/imgBookPages/page123_8.png";
import imagen9 from "../../../../assets/imgBookPages/page123_9.png";
import imagen10 from "../../../../assets/imgBookPages/page123_13.png";

export default function Page123() {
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
            padding: "10px 30px",
            marginTop: "40px",
          }}
        >
          1.- Vocabulary Exercise: Job Titles
        </h3>
        <Box
          style={{
            backgroundColor: "#D9E8FF",
            width: "80%",
            margin: "0 auto",
            display: "grid",
            padding: "15px",
            borderRadius: "20px",
            gridTemplateColumns: "1fr 2fr 1fr",
            gap: "5px",
          }}
        >
          <Box>
            <img
              src={imagen1}
              alt=""
              style={{ width: "100%", height: "80px", objectFit: "cover" }}
            />
            <img
              src={imagen4}
              alt=""
              style={{ width: "100%", height: "80px", objectFit: "cover" }}
            />
            <img
              src={imagen7}
              alt=""
              style={{ width: "100%", height: "80px", objectFit: "cover" }}
            />
          </Box>
          <Box>
            <img
              src={imagen2}
              alt=""
              style={{ width: "100%", height: "80px", objectFit: "cover" }}
            />
            <img
              src={imagen5}
              alt=""
              style={{ width: "100%", height: "80px", objectFit: "cover" }}
            />
            <img
              src={imagen8}
              alt=""
              style={{ width: "100%", height: "80px", objectFit: "cover" }}
            />
          </Box>
          <Box>
            <img
              src={imagen3}
              alt=""
              style={{ width: "100%", height: "80px", objectFit: "cover" }}
            />
            <img
              src={imagen6}
              alt=""
              style={{ width: "100%", height: "80px", objectFit: "cover" }}
            />
            <img
              src={imagen9}
              alt=""
              style={{ width: "100%", height: "80px", objectFit: "cover" }}
            />
          </Box>
        </Box>

        <Box sx={{ marginTop: "30px" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <ModalExercises />
            <p className="bold">
              Listen and practice the pronunciation of the following job
            </p>
            <Sound />
          </Box>
          <ul style={{ marginTop: "30px" }}>
            <li>
              <span className="bold">1. </span>Teacher
            </li>
            <li>
              <span className="bold">2. </span>Nurse
            </li>
            <li>
              <span className="bold">3. </span>Engineer
            </li>
            <li>
              <span className="bold">4. </span>Chef
            </li>
            <li>
              <span className="bold">5. </span>Doctor
            </li>
            <li>
              <span className="bold">6. </span>Artist
            </li>
            <li>
              <span className="bold">7. </span>Mechanic
            </li>
            <li>
              <span className="bold">8. </span>Journalist
            </li>
            <li>
              <span className="bold">9. </span>Accountant
            </li>
            <li>
              <span className="bold">10. </span>Architect
            </li>
          </ul>
        </Box>
      </Box>

      <img src={imagen10} alt="" />

      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>61</Typography>
      </Box>
    </Stack>
  );
}
