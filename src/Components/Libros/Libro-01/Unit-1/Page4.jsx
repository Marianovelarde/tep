import { Stack, Typography, Box, useMediaQuery, useTheme } from "@mui/material";
import ImgGroup from "../../../../assets/ImgLibro1/Unit1/ImgGroup.png";
import Vector1 from "../../../../assets/ImgLibro1/Unit1/Vector1.svg";
import ImgCelular from "../../../../assets/ImgLibro1/Unit1/Imgcelular.png";
import ImgHeart from "../../../../assets/ImgLibro1/Unit1/ImgHeart.svg";
import ImgFaceHappy from "../../../../assets/ImgLibro1/Unit1/ImgFaceHappy.svg";
import ImgFace1 from "../../../../assets/ImgLibro1/Unit1/ImgFace1.svg";
import ImgHeart2 from "../../../../assets/ImgLibro1/Unit1/ImgHeart2.svg";

export default function Page4() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Stack className="pageForm">
      <Box>
        <Box sx={{ position: "relative", display: "inline-block" }}>
          <img src={ImgGroup} alt="" style={{ width: "100%" }} />
          <Box
            sx={{
              position: "absolute",
              top: 0,
              bgcolor: "#D9E8FF",
              borderRadius: "0px 50px 50px 0px",
              width: "130px",
              p: "10px",
            }}
          >
            <Typography
              sx={{
                fontSize: "1.6rem",
                fontWeight: 700,
                fontStyle: "italic",
              }}
            >
              UNIT 1:
            </Typography>
          </Box>
          <Box
            sx={{
              position: "absolute",
              bottom: 60,
              left: 30,
            }}
          >
            <Typography
              sx={{
                fontSize: "36px",
                m: "auto",
                width: "60px",
                fontStyle: "italic",
                fontWeight: "700",
              }}
            >
              Greeting People
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "-30px",
        }}
        className="bookContainer"
      >
        <Box>
          <Typography
            sx={{
              width: "180px",
              padding: "10px 40px",
              fontSize: "20px",
              color: "#164773",
              fontWeight: 700,
              fontStyle: "italic",
              bgcolor: "#D9E8FF",
              borderRadius: "50px",
              marginBottom: "20px",
            }}
          >
            GRAMMAR:
          </Typography>

          <Typography
            sx={{
              fontSize: ".8rem",
              fontWeight: 600,
            }}
          >
            Verb to be present, Greetings, Subject Pronouns
          </Typography>
          <img src={Vector1} alt="vector1" style={{ width: "100%" }} />
          <Typography sx={{ m: "10px", fontStyle: "italic", fontWeight: 400 }}>
            Introductory Reading
          </Typography>
          <img
            src={ImgCelular}
            style={{ width: "100%", height: "170px", objectFit: "cover" }}
          />
        </Box>

        <Box sx={{ marginTop: "60px" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-evenly",
              fontSize: ".9rem",
            }}
          >
            <img
              src={ImgHeart}
              style={{ width: "55px", m: "50px", marginBottom: "-80px" }}
            />
            <img
              src={ImgFaceHappy}
              style={{ width: "65px", m: "50px", marginBottom: "-0px" }}
            />
            <img
              src={ImgFace1}
              style={{ width: "65px", m: "50px", marginBottom: "-40px" }}
            />
            <img
              src={ImgHeart2}
              style={{ width: "35px", marginBottom: "-100px" }}
            />
          </Box>

          <Box
            sx={{
              bgcolor: "#FFD859",
              borderRadius: "25px",
              border: "4px solid black",
              padding: "20px 20px 40px 20px",
            }}
          >
            <p
              style={{
                fontWeight: 700,
                fontSize: "1rem",
                textAlign: "center",
                margin: "20px 0",
              }}
            >
              Emoji Greetings
            </p>
            <p style={{ fontWeight: 500 }}>
              In the digital age, emojis have become a modern form of greeting.
              From smiling faces to hand waves, these tiny characters express a
              multitude of emotions in our text-based conversations.
            </p>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>70</Typography>
      </Box>
    </Stack>
  );
}
