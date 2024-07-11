import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page125_1.jpeg";
import imagen2 from "../../../../assets/imgBookPages/page125_2.jpeg";
import imagen3 from "../../../../assets/imgBookPages/page125_3.jpeg";
import imagen4 from "../../../../assets/imgBookPages/page125_4.jpeg";
import imagen5 from "../../../../assets/imgBookPages/page125_5.jpeg";
import imagen6 from "../../../../assets/imgBookPages/page125_6.jpeg";

export default function Page125() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3
          className="blueTitleWBG"
          style={{ display: "inline-block", padding: "10px 30px" }}
        >
          4.- Practice Exercises:
        </h3>

        <Box
          sx={{ display: "grid", gridTemplateColumns: "3fr 4fr", gap: "20px" }}
        >
          <Box>
            <Box>
              <Box sx={{ display: "flex", gap: "10px" }}>
                <ModalExercises />
                <p className="bold">
                  Write sentences in the present simple about different jobs:
                </p>
              </Box>
              <Box sx={{ marginLeft: "38px", marginTop: "30px" }}>
                <p>
                  <span className="bold">1. </span>A teacher ___ (teach)
                  students.
                </p>
                <p>
                  <span className="bold">2. </span>A chef ___ (cook) food in a
                  restaurant.
                </p>
              </Box>
            </Box>
            <Box>
              <Box sx={{ display: "flex", gap: "10px", marginTop: "60px" }}>
                <ModalExercises />
                <p className="bold">Make negative sentences about jobs:</p>
              </Box>
              <Box sx={{ marginLeft: "38px", marginTop: "30px" }}>
                <p>
                  <span className="bold">1. </span>A shop assistant ___ (not
                  work) in an office
                </p>
                <p>
                  <span className="bold">2. </span>A driver ___ (not teach) at a
                  school.
                </p>
              </Box>
            </Box>
            <Box>
              <Box sx={{ display: "flex", gap: "10px", marginTop: "60px" }}>
                <ModalExercises />
                <p className="bold">Form questions using the present simple:</p>
              </Box>
              <Box sx={{ marginLeft: "38px", marginTop: "30px" }}>
                <p>
                  <span className="bold">1. </span>___ you (work) in a hospital?
                </p>
                <p>
                  <span className="bold">2. </span>___ he (manage) a shop?
                </p>
              </Box>
            </Box>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
              paddingTop: "60px",
            }}
          >
            <img
              src={imagen1}
              alt=""
              style={{ width: "100%", heigth: "300px", objectFit: "cover" }}
            />
            <img
              src={imagen2}
              alt=""
              style={{ width: "100%", heigth: "300px", objectFit: "cover" }}
            />
            <img
              src={imagen3}
              alt=""
              style={{
                width: "100%",
                heigth: "300px",
                maxHeight: "99px",
                objectFit: "cover",
              }}
            />
            <img
              src={imagen4}
              alt=""
              style={{ width: "100%", heigth: "300px", objectFit: "cover" }}
            />
            <img
              src={imagen5}
              alt=""
              style={{ width: "100%", heigth: "300px", objectFit: "cover" }}
            />
            <img
              src={imagen6}
              alt=""
              style={{ width: "100%", heigth: "300px", objectFit: "cover" }}
            />
          </Box>
        </Box>

        <Box>
          <p className="gradiente" style={{ margin: "30px 0" }}>
            3. Common Mistakes:
          </p>

          <Box
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "30px",
            }}
          >
            <Box>
              <p style={{ marginBottom: "20px" }}>
                • Forgetting to add 's' or 'es' in the third person singular
                (he, she, it) in affirmative sentences.
              </p>
              <p
                style={{
                  border: "3px solid #FF462D",
                  borderRadius: "50px",
                  padding: "10px 15px",
                  textAlign: "center",
                  marginBottom: "20px",
                }}
              >
                <span style={{ color: "#FF385C", fontWeight: "bold" }}>
                  Incorrect:{" "}
                </span>
                She teach in a school.
              </p>
              <p
                style={{
                  border: "3px solid #00C938",
                  borderRadius: "50px",
                  padding: "10px 15px",
                  textAlign: "center",
                }}
              >
                <span style={{ color: "#00C938", fontWeight: "bold" }}>
                  Correct:{" "}
                </span>
                She teaches in a school.
              </p>
            </Box>
            <Box>
              <p style={{ marginBottom: "35px" }}>
                • Using the wrong form of 'do' in questions and negatives.
              </p>
              <p
                style={{
                  border: "3px solid #FF462D",
                  borderRadius: "50px",
                  padding: "10px 15px",
                  textAlign: "center",
                  marginBottom: "20px",
                }}
              >
                <span style={{ color: "#FF385C", fontWeight: "bold" }}>
                  Incorrect:{" "}
                </span>
                Does you work in a shop?
              </p>
              <p
                style={{
                  border: "3px solid #00C938",
                  borderRadius: "50px",
                  padding: "10px 15px",
                  textAlign: "center",
                }}
              >
                <span style={{ color: "#00C938", fontWeight: "bold" }}>
                  Correct:{" "}
                </span>
                Do you work in a shop?
              </p>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">63</p>
      </Box>
    </Stack>
  );
}
