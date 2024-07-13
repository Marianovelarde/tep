import { Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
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
    <Stack
      sx={{
        m: "20px auto",
        minWidth: "900px",
        border: "1px solid lightgray",
        p: "0px 0px 5px",
        maxWidth: "1400px",
      }}
    >
      <Stack>
        <Stack sx={{ position: "relative", display: "inline-block" }}>
          <img src={ImgGroup} alt="" style={{ width: "100%" }} />
          <Stack
            sx={{
              position: "absolute",
              top: 0,
              bgcolor: "#D9E8FF",
              borderRadius: "0px 50px 50px 0px",
              width: "280px",
              height: "50px",
              p: "10px",
            }}
          >
            <Typography
              sx={{
                fontSize: "36px",
                m: "auto",
                color: "BLACK",
                fontWeight: 700,
                fontStyle: "italic",
              }}
            >
              UNIT 1:
            </Typography>
          </Stack>
          <Stack
            sx={{
              position: "absolute",
              bottom: 100,
              m: "40px 35px 30px 40px  ",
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
          </Stack>
        </Stack>
      </Stack>
      <Stack sx={{ display: "flex", flexDirection: "row" }}>
        <Stack sx={{ width: "450px", p: "20px 20px 0px 20px" }}>
          <Stack
            sx={{
              bgcolor: "#D9E8FF",
              borderRadius: "50px",
              width: "240px",
              height: "30px",
              p: "10px",
              m: "-50px 0px 0px 30px",
            }}
          >
            <Typography
              sx={{
                fontSize: "20px",
                m: "auto",
                color: "#164773",
                fontWeight: 700,
                fontStyle: "italic",
              }}
            >
              GRAMMAR:
            </Typography>
          </Stack>
          <Typography
            sx={{
              width: "350px",
              m: "20px 0px 10px 10px",
              fontWeight: 600,
            }}
          >
            Verb to be present, Greetings, Subject Pronouns
          </Typography>
          <img
            src={Vector1}
            alt="vector1"
            style={{ margin: "10px 10px", width: "390px" }}
          />
          <Typography sx={{ m: "10px", fontStyle: "italic", fontWeight: 400 }}>
            Introductory Reading
          </Typography>
          <img
            src={ImgCelular}
            style={{ width: "330px", height: "220px", margin: "10px 20px 0px" }}
          />
        </Stack>

        <Stack sx={{ width: "90%" }}>
          <Stack
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-evenly",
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
          </Stack>

          <Stack
            sx={{
              bgcolor: "#FFD859",
              width: "400px",
              height: "300px",
              borderRadius: "25px",
              margin: "50px auto 0px",
              border: "4px solid black",
            }}
          >
            <Typography
              sx={{ m: "55px auto 10px", fontSize: "20px", fontWeight: 700 }}
            >
              Emoji Greetings
            </Typography>
            <Typography sx={{ width: "300px", m: "0px auto", fontWeight: 500 }}>
              In the digital age, emojis have become a modern form of greeting.
              From smiling faces to hand waves, these tiny characters express a
              multitude of emotions in our text-based conversations.{" "}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
      <Stack sx={{ m: "20px auto 0px" }}>
        <Typography sx={{ fontWeight: 700 }}>1</Typography>
      </Stack>
    </Stack>
  );
}
