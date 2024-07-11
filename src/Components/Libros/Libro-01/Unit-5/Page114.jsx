import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";

export default function Page114() {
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
            marginBottom: "30px",
          }}
        >
          1.- Vocabulary
        </h3>

        <Box
          sx={{
            backgroundColor: "#FFD0A5",
            borderRadius: "20px",
            padding: "20px",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Box sx={{}}>
              <ModalExercises />
            </Box>
            <p sx={{ fontSize: ".8rem" }}>
              <span style={{ fontWeight: "bold" }}>Instructions: </span>Match
              each object to the place in the city where you are most likely to
              find it. Write the letter of the correct place next to each
              object.
            </p>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              marginTop: "20px",
            }}
          >
            <Box>
              <p style={{ fontWeight: "bold" }}>Objects:</p>
              <ul style={{ listStyle: "none" }}>
                <li>
                  <span style={{ fontWeight: "bold" }}>1. </span>Books
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>2. </span>Medicine
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>3. </span>Fresh
                  Vegetables
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>4. </span>Movie Tickets
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>5. </span>Sports
                  Equipment
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>6. </span>Laptop
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>7. </span>Clothes
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>8. </span>Art Supplies
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>9. </span>Train Ticket
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>10. </span>Coffee
                </li>
              </ul>
            </Box>
            <Box>
              <p style={{ fontWeight: "bold" }}>Places:</p>
              <ul style={{ listStyle: "none" }}>
                <li>
                  <span style={{ fontWeight: "bold" }}>A. </span>Sports Store
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>B. </span>Electronics
                  Store
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>C. </span>Clothing Store
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>D. </span>Art Store
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>E. </span>Train Station
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>F. </span>Café
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>G. </span>Supermarket
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>H. </span>Cinema
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>I. </span>Pharmacy
                </li>
                <li>
                  <span style={{ fontWeight: "bold" }}>J. </span>Library
                </li>
              </ul>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            backgroundColor: "#FFD0A5",
            borderRadius: "20px",
            padding: "20px",
            marginTop: "20px",
            position: "relative",
          }}
        >
          <svg
            style={{ position: "absolute", right: 0, top: -60 }}
            width="98"
            height="99"
            viewBox="0 0 98 99"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_574_1553)">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M37.9574 91.8862C42.8422 87.9734 53.8821 80.8292 55.8503 80.3018C56.9575 80.0051 57.779 79.2576 57.6225 78.6733C57.2763 77.3816 53.208 77.9443 49.8405 79.7696C47.59 80.9659 47.5982 80.9965 49.7442 78.1801C54.677 71.6173 60.6814 57.1203 59.859 53.682C59.6178 52.6589 72.2474 44.0667 70.741 19.2542C70.2747 11.732 66.05 3.4697 63.2498 4.58261C62.7742 4.77597 62.5431 5.26641 62.6359 5.73596L63.6297 10.183C68.8798 33.9593 59.2459 47.0887 59.2234 47.1277C59.057 46.8756 58.1255 39.7087 49.1537 38.9483C45.2093 38.6208 41.1152 39.9485 38.8303 43.2307C31.4923 53.7341 40.7334 63.619 52.4846 57.8992C54.0547 57.116 54.036 56.9231 52.9434 60.8417C51.0564 67.5772 45.9315 76.4988 39.8119 83.6762C37.5242 86.3329 37.5715 86.3862 38.5728 81.6351C40.9877 70.473 39.5593 64.527 35.8313 70.1736C34.9879 71.4544 34.8204 72.0595 33.4206 79.7522C32.8909 82.6959 31.8544 87.1929 31.1171 89.7308C29.761 94.5111 29.7698 95.036 31.224 95.1737C33.0413 95.3131 34.6197 94.5606 37.9574 91.8862ZM45.5547 56.3938C40.7299 55.6099 40.111 49.1174 44.286 43.417C46.3848 40.5472 50.1902 41.3405 52.4939 45.1402C53.8605 47.411 54.6007 52.3877 53.6726 53.2297C51.5523 55.2811 47.7312 56.7665 45.5547 56.3938Z"
                fill="black"
              />
            </g>
            <defs>
              <clipPath id="clip0_574_1553">
                <rect
                  width="79.5977"
                  height="79.5977"
                  fill="white"
                  transform="translate(97.4869 77.7109) rotate(165)"
                />
              </clipPath>
            </defs>
          </svg>

          <p style={{ fontWeight: "bold", marginBottom: "30px" }}>Answers:</p>
          <Box>
            <ul
              style={{
                fontWeight: "bold",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                1.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                2.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                3.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                4.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
              </li>

              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                5.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                6.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                7.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                8.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                9.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                10.
                <svg
                  style={{ marginTop: "10px" }}
                  width="520"
                  height="2"
                  viewBox="0 0 520 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="0.458252"
                    y1="0.64209"
                    x2="519.135"
                    y2="0.64209"
                    stroke="black"
                  />
                </svg>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>51</Typography>
      </Box>
    </Stack>
  );
}
