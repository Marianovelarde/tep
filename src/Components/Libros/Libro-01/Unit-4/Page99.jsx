import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page99_1.png";
import imagen2 from "../../../../assets/imgBookPages/page99_2.png";

export default function Page99() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
      }}
    >
      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Typography
          sx={{
            marginTop: "30px",
            textAlign: "center",
            color: "#164773",
            fontWeight: "700",
            fontSize: "1.1rem",
          }}
        >
          TALK ABOUT LIFE AND ASK ABOUT OTHERS'
        </Typography>
        <Typography
          sx={{
            textTransform: "uppercase",
            margin: "30px 0",
            textAlign: "center",
            width: "400px",
            padding: "10px 0",
            borderRadius: "100px",
            backgroundColor: "#D9E8FF",
            color: "#164773",
            fontWeight: "700",
            fontSize: "1.1rem",
          }}
        >
          1.- Vocabulary: Action verbs
        </Typography>

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 2fr" }}>
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Box sx={{}}>
                <ModalExercises />
              </Box>
              <Typography sx={{ fontSize: ".8rem" }}>
                Look for the words:
              </Typography>
            </Box>
            <ul
              style={{
                listStyle: "none",
                fontSize: ".8rem",
                margin: "20px 0 0 35px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
              }}
            >
              <li>"run",</li>
              <li>"jump",</li>
              <li>"play",</li>
              <li>"read",</li>
              <li>"write",</li>
              <li>"climb",</li>
              <li>"sing",</li>
              <li>"dance",</li>
              <li>"draw",</li>
              <li>"cook".</li>
            </ul>

            <Box
              sx={{ display: "flex", alignItems: "center", marginTop: "10px" }}
            >
              <Typography
                sx={{
                  fontSize: ".8rem",
                  fontStyle: "italic",
                  fontWeight: "700",
                }}
              >
                Happy searching!
              </Typography>
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M14.2311 5.95662C9.5718 6.83635 7.17703 10.3227 7.17703 16.3015C7.16074 22.427 13.3351 26.1903 19.6886 23.9258L20.8616 23.5022C21.8228 24.5123 21.9857 24.5123 20.9594 25.1313C20.1448 25.6201 20.2262 26.1251 20.7475 26.3206C21.4481 26.5812 25.7001 30.6703 26.2703 31.6641C28.3719 35.3296 33.6176 34.0426 33.2592 31.1754C33.0963 29.8721 32.1025 28.357 30.9295 27.2818C29.6262 26.0762 28.8932 25.0987 27.932 23.2741C27.0034 21.4984 26.1726 21.1074 24.967 21.8405C24.4457 22.15 24.3968 22.1663 24.1199 21.9057C23.5497 21.4007 23.5822 21.0585 24.2828 19.9996C26.9545 15.8942 27.1011 12.3102 24.7389 9.45922C21.4481 5.48418 18.6297 6.9178 20.5521 8.15593C25.2277 11.1535 24.9833 17.2464 19.9982 21.8405C17.2287 24.3982 11.6571 23.0298 10.2235 19.4457C7.95904 13.7438 11.6897 6.21728 17.7337 7.42283C19.819 7.96044 20.6498 4.75108 14.2311 5.95662ZM13.5794 10.0131C12.8789 10.5996 13.3351 11.1046 14.6384 10.2086C15.5507 9.58955 15.9906 9.47551 16.8214 9.67101C17.9129 9.91538 18.5808 9.63843 18.2387 9.08453C18.1247 8.88904 15.7299 8.20481 13.5794 10.0131ZM20.1122 9.80133C19.2325 9.75246 19.0044 10.2412 19.6072 10.8766C20.3566 11.6748 21.8554 11.8052 21.7739 11.0721C21.7251 10.567 20.7801 9.83392 20.1122 9.80133ZM25.7816 23.4533C25.9119 23.991 27.1989 25.8807 27.8831 26.5812C28.714 27.4121 29.0724 27.966 30.1476 29.139C32.3306 31.5338 29.724 33.9123 27.6713 30.9147C25.081 27.1351 22.6699 25.9459 22.7025 25.506C22.7514 24.9521 25.6675 22.9972 25.7816 23.4533Z"
                  fill="black"
                />
              </svg>
            </Box>
          </Box>

          <Box>
            <img
              src={imagen1}
              alt=""
              style={{ width: "310px", height: "280px", marginLeft: "60px" }}
            />
          </Box>
        </Box>

        {/* ? ----------------- Actividad 2 ---------------- */}

        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Box sx={{}}>
              <ModalExercises />
            </Box>
            <Typography
              sx={{
                textTransform: "uppercase",
                margin: "30px 0",
                textAlign: "center",
                width: "460px",
                padding: "10px 0",
                borderRadius: "100px",
                backgroundColor: "#D9E8FF",
                color: "#164773",
                fontWeight: "700",
                fontSize: "1.1rem",
              }}
            >
              2.- Speaking: Tell me about your family
            </Typography>
            <svg
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_1025_1579)">
                <path
                  d="M8.96216 4.08301L5.21216 7.08301H2.21216V11.583H5.21216L8.96216 14.583V4.08301Z"
                  fill="#164773"
                  stroke="#164773"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15.0147 4.03027C16.4207 5.43673 17.2106 7.34404 17.2106 9.33277C17.2106 11.3215 16.4207 13.2288 15.0147 14.6353M12.3672 6.67777C13.0702 7.381 13.4651 8.33466 13.4651 9.32902C13.4651 10.3234 13.0702 11.277 12.3672 11.9803"
                  stroke="#164773"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_1025_1579">
                  <rect
                    width="18"
                    height="18"
                    fill="white"
                    transform="translate(0.712158 0.333008)"
                  />
                </clipPath>
              </defs>
            </svg>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "5fr 4fr",
              gap: "20px",
            }}
          >
            <Box
              sx={{
                fontSize: ".8rem",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontWeight: "500",
              }}
            >
              <p>
                <span style={{ color: "#FF462D", fontWeight: "bold" }}>
                  Person A:{" "}
                </span>
                Hello, I have a big family. I have two brothers and one sister.
                How about you?
              </p>
              <p>
                <span style={{ color: "#1814F3", fontWeight: "bold" }}>
                  Person B:{" "}
                </span>
                Hi! My family is smaller. I have one brother. What do you do
                with your family?
              </p>
              <p>
                <span style={{ color: "#FF462D", fontWeight: "bold" }}>
                  Person A:{" "}
                </span>
                We often eat dinner together and on weekends, we go to the park.
                It's fun. And you?
              </p>
              <p>
                <span style={{ color: "#1814F3", fontWeight: "bold" }}>
                  Person B:{" "}
                </span>
                My family likes watching movies on Friday nights. And sometimes,
                we visit my grandparents.
              </p>

              <p>
                <span style={{ color: "#FF462D", fontWeight: "bold" }}>
                  Person A:{" "}
                </span>
                That sounds nice. Family time is important.
              </p>

              <p>
                <span style={{ color: "#1814F3", fontWeight: "bold" }}>
                  Person B:{" "}
                </span>
                Yes, it is. I enjoy it a lot.
              </p>
            </Box>

            <img
              src={imagen2}
              alt=""
              style={{ width: "100%", height: "245px", objectFit: "cover" }}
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>34</Typography>
      </Box>
    </Stack>
  );
}
