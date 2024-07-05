import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import Sound from "../../../../Icons/Sound";
import imagen1 from "../../../../assets/imgBookPages/page109_1.png";
import imagen2 from "../../../../assets/imgBookPages/page109_2.png";
import imagen3 from "../../../../assets/imgBookPages/page109_3.png";
import imagen4 from "../../../../assets/imgBookPages/page109_4.png";

export default function Page109() {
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
        <h3 className="blueTitleWBG">15.- Ask and talk about photos</h3>

        <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <p style={{ fontWeight: "bold" }}>
            Vocabulary Exercise: Family activities
          </p>
          <Sound />
        </Box>

        <p style={{ margin: "20px 0 30px 0" }}>
          • Listen to the following conversations. What are some the activities
          the Perez family do together on weekends. Tik the words and phrases in
          the order they are mentione
        </p>

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box
            sx={{
              backgroundColor: "#E9F2FF",
              width: "500px",
              padding: "20px",
              boxShadow: "3px 4px 8px rgba(0, 0, 0, 0.2)",
              position: "relative",
            }}
          >
            <img
              src={imagen1}
              alt="cinta"
              style={{ position: "absolute", top: "-20px", left: "-30px" }}
            />

            <img
              src={imagen2}
              alt="cinta"
              style={{ position: "absolute", top: "-60px", right: "-78px" }}
            />

            <img
              src={imagen3}
              alt="cinta"
              style={{ position: "absolute", bottom: "-35px", left: "-60px" }}
            />

            <img
              src={imagen4}
              alt="cinta"
              style={{ position: "absolute", bottom: "-35px", right: "-60px" }}
            />
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                marginLeft: "100px",
              }}
            >
              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>1. </span>Making pancakes
                  for breakfast{" "}
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>2. </span>Going for a
                  swim at the local pool
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>3. </span>Riding bikes in
                  the park
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>4. </span>Visiting a
                  museum
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>5. </span>Having a picnic
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>6. </span>Watching a
                  comedy movie together
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>7. </span>Playing
                  basketball
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>8. </span>Helping Grandma
                  in her garden
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>9. </span>Going shopping
                  at the mall
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>10. </span>Preparing
                  sandwiches for a picnic
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>11. </span>Attending a
                  music concert
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>12. </span>Baking cookies
                  together
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>13. </span>Reading books
                  in the library
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>14. </span>Going on a
                  hiking trip
                </p>
              </li>

              <li
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    borderRadius: "3px",
                    border: "1px solid #222",
                    width: "35px",
                    height: "25px",
                  }}
                ></span>
                <p>
                  <span style={{ fontWeight: "bold" }}>15. </span>Visiting the
                  zoo
                </p>
              </li>
            </ul>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>45</Typography>
      </Box>
    </Stack>
  );
}
