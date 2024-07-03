import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page101_1.jfif";
import imagen2 from "../../../../assets/imgBookPages/page101_2.jfif";
import imagen3 from "../../../../assets/imgBookPages/page101_3.jfif";
import imagen4 from "../../../../assets/imgBookPages/page101_4.png";

export default function Page101() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
      }}
    >
      <Box sx={{ width: "90%", margin: "0 auto", paddingTop: "30px" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <Typography sx={{ fontSize: ".8rem" }}>
            Exercise 3: Questions
          </Typography>
        </Box>

        <Box sx={{ margin: "20px 0 0 38px" }}>
          <Typography
            sx={{
              fontSize: ".8rem",
              fontWeight: 500,
              marginBottom: "10px",
              width: "400px",
            }}
          >
            Instructions: Formulate questions using "do" or "does" with the
            given verb.
          </Typography>

          <Box sx={{ display: "grid", gridTemplateColumns: "2fr 1fr" }}>
            <ul
              style={{
                listStyle: "none",
                fontSize: ".8rem",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <li>
                <span style={{ fontWeight: "bold" }}>1. </span>__________ you
                __________ (play) the piano?
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>2. </span>__________ she
                __________ (work) on weekends?
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>3. </span>__________ they
                __________ (know) how to swim?
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>4. </span> __________ it
                __________ (get) cold in the winter here?
              </li>
              <li>
                <span style={{ fontWeight: "bold" }}>5. </span> __________ your
                parents __________ (watch) TV in the evening?
              </li>
            </ul>

            <Box sx={{ position: "relative" }}>
              <svg
                style={{
                  position: "absolute",
                  top: "-60px",
                  zIndex: "800",
                  right: "-32px",
                }}
                width="218"
                height="316"
                viewBox="0 0 218 316"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M108.179 1.44451C149.968 -5.00076 181.752 34.1105 210.376 62.5111C237.305 89.2309 260.213 119.23 263.292 155.349C266.625 194.453 256.307 234.532 227.53 263.771C197.261 294.526 151.359 325.732 108.179 312.953C65.9757 300.464 70.8535 244.766 47.4813 210.488C33.5003 189.983 3.06763 179.374 0.718363 155.349C-1.74992 130.107 20.7048 110.859 35.6467 89.4596C58.1105 57.287 66.8308 7.82158 108.179 1.44451Z"
                  fill="#FFDA7B"
                />
              </svg>

              <img
                src={imagen1}
                alt="piano"
                style={{
                  marginLeft: "30px",
                  position: "relative",
                  zIndex: "999",
                  width: "160px",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "100%",
                }}
              />
            </Box>
          </Box>
        </Box>

        <Typography
          sx={{
            textTransform: "uppercase",
            margin: "20px 0",
            textAlign: "center",
            width: "90%",
            padding: "10px 0",
            borderRadius: "100px",
            backgroundColor: "#D9E8FF",
            color: "#164773",
            fontWeight: "700",
            fontSize: "1.1rem",
            position: "relative",
            zIndex: "999",
          }}
        >
          4.- Pronunciation Exercise: Sentence Stress
        </Typography>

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
          <Typography sx={{ fontSize: ".8rem" }}>
            • Listen and repeat sentences, focusing on stressing the key words
            (e.g., "I cook dinner every night").
          </Typography>
          <svg
            width="26"
            height="25"
            viewBox="0 0 19 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_615_842)">
              <path
                d="M8.96216 3.75L5.21216 6.75H2.21216V11.25H5.21216L8.96216 14.25V3.75Z"
                fill="#164773"
                stroke="#164773"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15.0147 3.69727C16.4207 5.10372 17.2106 7.01103 17.2106 8.99977C17.2106 10.9885 16.4207 12.8958 15.0147 14.3023M12.3672 6.34477C13.0702 7.04799 13.4651 8.00165 13.4651 8.99602C13.4651 9.99038 13.0702 10.944 12.3672 11.6473"
                stroke="#164773"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_615_842">
                <rect
                  width="18"
                  height="18"
                  fill="white"
                  transform="translate(0.712158)"
                />
              </clipPath>
            </defs>
          </svg>
        </Box>

        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}
        >
          <Box>
            <p
              style={{
                fontSize: ".8rem",
                fontWeight: 500,
                marginBottom: "25px",
              }}
            >
              <span style={{ fontWeight: "bold" }}>1. </span>"We always go to
              the park on Sundays."
            </p>
            <img
              src={imagen2}
              alt="paisaje"
              style={{
                width: "260px",
                height: "120px",
                objectFit: "cover",
                border: "5px solid #FFDA7B",
              }}
            />
          </Box>

          <Box>
            <p
              style={{
                fontSize: ".8rem",
                fontWeight: 500,
                marginBottom: "10px",
              }}
            >
              <span style={{ fontWeight: "bold" }}>3. </span>"He buys fresh
              fruit from the market each morning."
            </p>
            <img
              src={imagen3}
              alt="paisaje"
              style={{
                width: "260px",
                height: "120px",
                objectFit: "cover",
                border: "5px solid #FFDA7B",
              }}
            />
          </Box>

          <Box
            sx={{ position: "relative", display: "flex", alignItems: "center" }}
          >
            <p
              style={{
                fontSize: ".8rem",
                fontWeight: 500,
              }}
            >
              <span style={{ fontWeight: "bold" }}>2. </span>"She reads a book
              before bedtime every night."
            </p>
            <svg
              style={{ position: "absolute", right: "0", top: "40" }}
              width="87"
              height="87"
              viewBox="0 0 87 87"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_949_813)">
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M75.5127 50.2414C72.5937 51.1919 72.1451 51.4433 69.5371 53.5816C66.4652 56.1188 66.5415 56.1019 66.0659 53.9902C65.8716 53.1128 65.6838 52.4101 65.6456 52.4185C65.6075 52.427 64.3047 52.6514 62.7457 52.9486C55.2968 54.334 54.2854 54.5019 50.6718 54.8459C44.0473 55.4726 38.5473 54.1293 34.4041 50.8528C34.1627 50.6662 33.633 50.6234 32.7658 50.7194C29.1444 51.1372 24.1867 50.074 19.374 47.8582C14.5256 45.6263 10.3882 42.4125 8.85233 40.1033C7.68053 38.3539 7.7833 35.8179 11.4992 39.261C16.5746 43.9639 24.1843 47.7134 30.3085 48.5502C32.5866 48.8621 32.5866 48.8621 31.9097 47.2512C29.3882 41.2864 35.6139 34.2331 43.148 34.5336C51.6077 34.8932 49.2217 45.5145 39.8478 49.1591C38.9551 49.5008 38.1877 49.8308 38.1335 49.8749C37.9978 49.985 39.633 50.8634 40.9328 51.384C45.7984 53.332 50.0915 53.3817 60.2802 51.5736C65.8353 50.5996 65.373 50.8621 65.0228 48.7386C64.3805 45.0069 65.5493 43.9237 68.7489 45.2882C70.7003 46.1127 72.4834 46.6461 75.9301 47.4276C79.3275 48.204 79.2023 49.0481 75.5127 50.2414ZM45.2095 43.8417C46.6098 41.4906 45.5146 38.1714 42.9522 37.01C40.2612 35.7731 34.9375 37.8645 33.9379 40.543C32.8873 43.3529 34.7812 48.5441 36.769 48.304C40.6217 47.8109 43.855 46.1106 45.2095 43.8417Z"
                  fill="#164773"
                />
              </g>
              <defs>
                <clipPath id="clip0_949_813">
                  <rect
                    width="61.1586"
                    height="61.1586"
                    fill="white"
                    transform="matrix(0.776578 -0.630022 -0.630022 -0.776578 38.5312 86.5891)"
                  />
                </clipPath>
              </defs>
            </svg>
          </Box>
          <Box>
            <img
              src={imagen4}
              alt="paisaje"
              style={{
                width: "260px",
                height: "120px",
                objectFit: "cover",
                border: "5px solid #FFDA7B",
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>38</Typography>
      </Box>
    </Stack>
  );
}
