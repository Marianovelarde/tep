import { Stack, Typography } from "@mui/material";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import ImgPage83 from "../../../../assets/ImgLibro1/Unit1/ImgPage83.png";
import ImgPages83 from "../../../../assets/ImgLibro1/Unit1/ImgPages83.png";

function Page83() {
  const questions = [
    { question: "What is the capital of Ecuador?" },
    {
      question:
        "What is a popular Ecuadorian dish mentioned in the paragraph? ",
    },
    { question: " What is the name of a famous monument in Quito? " },
    { question: "What do people in Ecuador often eat for breakfast? " },
  ];

  return (
    <Stack
      sx={{
        m: "35px auto",
        minWidth: "400px",
        border: "1px solid lightgray",
        p: "35px 35px 10px 35px",
        maxWidth: "1200px",
      }}
    >
      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          height: "50px",
          p: "10px",
        }}
      >
        <Typography
          sx={{
            fontSize: "25px",
            m: "5px 40px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
          9.- READING ACTIVITY: COMPREHENSION QUESTIONS{" "}
        </Typography>
      </Stack>
      <Stack sx={{ m: "30px 15px", display: "flex", flexDirection: "row" }}>
        <ModalExercises />
        <Typography
          sx={{ alignItems: "center", m: "auto 35px", fontSize: "20px" }}
        >
          Read a paragraph about Ecuador. Answer the questions below
        </Typography>
      </Stack>
      <Stack
        sx={{
          p: " 10px 40px",
          justifyContent: "center",
          boder: "1px solid red",
        }}
      >
        <img
          src={ImgPage83}
          alt="img"
          style={{ width: "100%", m: "25px auto" }}
        />
      </Stack>
      <Stack sx={{ m: "35px" }}>
        <Typography
          sx={{
            width: "100%",
            fontSize: "20px",
            fontWeight: 500,
            lineHeight: "30px",
          }}
        >
          Ecuador is a beautiful country in South America. It is known for its
          rich culture and diverse landscapes. The capital of Ecuador is Quito.
          Quito is home to the Middle of the World Monument, marking the
          equator's line. In Ecuador, people often eat empanadas, a type of
          stuffed pastry, for breakfast. They are also fond of seafood and
          plantains. A popular Ecuadorian dish is ceviche, a seafood dish
          marinated in citrus juices.
        </Typography>
      </Stack>

      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
          maxHeight: "270px",
        }}
      >
        <Stack sx={{ justifyContent: "space-evenly", m: "-30px 0px" }}>
          {questions.map((item) => (
            <li style={{ fontSize: "24px" }}>{item.question}</li>
          ))}
        </Stack>
        <img src={ImgPages83} alt="img83" style={{ width: "300px" }} />
      </Stack>
      <Stack sx={{ m: "35px auto 0px" }}>
        <Typography sx={{ fontWeight: 700 }}>7</Typography>
      </Stack>
    </Stack>
  );
}
export default Page83;
