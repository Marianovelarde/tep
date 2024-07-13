import React from "react";
import {
  Typography,
  IconButton,
  Stack,
  TableContainer,
  Table,
  TableHead,
  Box,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Grid,
} from "@mui/material";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import ImgPage5 from "../../../../assets/ImgLibro1/Unit1/ImgPage5.png";
import DueDateTimePage5 from "../../../../assets/ImgLibro1/Unit1/DueDateTimePage5.png";
import Vector19Page5 from "../../../../assets/ImgLibro1/Unit1/Vector19Page5.png";

const Page5 = () => {
  const dialogo = [
    { person: "Tom", id: 1, text: "Hello" },
    { person: "Anna", id: 2, text: "Hi,there" },
    { person: "Tom", id: 3, text: "I'm Tom. What's your name" },
    { person: "Anna", id: 4, text: "I'm Anna, It's a pleasure to meet you" },
    { person: "Tom", id: 5, text: "Nice to meet you too, Anna!" },
    { person: "Anna", id: 6, text: "So, Tom, where are you from?" },
    { person: "Tom", id: 7, text: "I'm from Canada" },
  ];

  const texts = [
    {
      number: 1,
      title: "To Talk About Yourself or Others:",
      text: ["I am excited.", "She is my sister."],
    },
    {
      number: 2,
      title: "To Describe Things:",
      text: ["The dog is big.", "The apples are red."],
    },
  ];

  const data = [
    { subject: "I", form: "am", examples: "“I am a student.”" },
    { subject: "You", form: "are", examples: "“You are my friend.”" },
    {
      subject: "He/She/It",
      form: "is",
      examples: "“He is a teacher.”\n“She is kind.”\n“It is sunny.”",
    },
    {
      subject: "We/You/They",
      form: "are",
      examples:
        "“We are in the same class.”\n“You are very helpful.”\n“They are happy.”",
    },
  ];

  return (
    <Stack
      sx={{
        m: "35px auto",
        minWidth: "700px",
        border: "1px solid lightgray",
        p: "35px 35px 10px",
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
          4. INTRODUCE YOURSELF:{" "}
        </Typography>
      </Stack>
      <Stack sx={{ display: "flex", flexDirection: "row", m: "30px 0px" }}>
        <Stack>
          <Stack
            sx={{
              m: "20px -20px",
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-evenly",
              maxWidth: "400px",
              textAlign: "left",
            }}
          >
            <ModalExercises />
            <Typography sx={{ m: "auto 5px", fontWeight: 600 }}>
              Dialogue
            </Typography>
            <IconButton>
              <VolumeUpIcon
                sx={{ color: "#164773", m: "auto 0px", fontSize: "30px" }}
              />
            </IconButton>
          </Stack>

          <Stack>
            {dialogo.map((item) => (
              <Typography
                key={item.id}
                sx={{
                  m: "5px 40px",
                  display: "flex",
                  flexDirection: "row",
                  color: item.person === "Tom" ? "blue" : "orange",
                  fontWeight: 800,
                }}
              >
                {item.person}:{" "}
                <Typography
                  sx={{ color: "black", ml: "15px", fontWeight: 500 }}
                >
                  {item.text}
                </Typography>
              </Typography>
            ))}
          </Stack>
        </Stack>
        <img
          src={ImgPage5}
          alt="foto5"
          style={{ width: "400px", marginLeft: "55px" }}
        />
      </Stack>

      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          height: "50px",
          p: "10px",
          m: "35px 0px",
        }}
      >
        <Typography
          sx={{
            fontSize: "27px",
            m: "5px 40px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
          5. GRAMMAR FOCUS:
        </Typography>
      </Stack>

      <Stack sx={{ p: "10px" }}>
        <Typography
          sx={{ fontFamily: "Montserrat", fontSize: "20px", fontWeight: 400 }}
        >
          The verb "be" is very important in English. In the present tense, it
          changes depending on the subject (who or what we are talking about).
        </Typography>
      </Stack>

      <TableContainer
        component={Paper}
        sx={{
          border: "1px solid #164773",
          borderBottom: "none",
          borderRadius: "10px",
          m: "25px 0px",
          boxShadow: "none",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#164773" }}>
              <TableCell
                sx={{
                  color: "white",
                  fontSize: "20px",
                  fontWeight: 700,
                  width: "220px",
                  borderRight: "1px solid #164773",
                }}
              >
                Subject
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                  fontSize: "20px",
                  fontWeight: 700,
                  borderRight: "1px solid #164773",
                }}
              >
                Form of “Be”
              </TableCell>
              <TableCell
                sx={{ color: "white", fontSize: "20px", fontWeight: 700 }}
              >
                Examples
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => (
              <TableRow key={index}>
                <TableCell
                  sx={{
                    color: "#000000",
                    fontSize: "18px",
                    fontWeight: 500,
                    borderBottom: "1px solid #164773",
                    borderRight: "1px solid #164773",
                  }}
                >
                  {row.subject}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#000000",
                    fontSize: "18px",
                    fontWeight: 500,
                    borderBottom: "1px solid #164773",
                    borderRight: "1px solid #164773",
                  }}
                >
                  {row.form}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#000000",
                    fontSize: "18px",
                    fontWeight: 500,
                    borderBottom: "1px solid #164773",
                  }}
                >
                  {row.examples.split("\n").map((example, i) => (
                    <Stack key={i}>{example}</Stack>
                  ))}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          marginLeft: "5%",
        }}
      >
        <Stack sx={{ margin: "0px 25px" }}>
          <img
            src={DueDateTimePage5}
            alt="imgpage5"
            style={{ width: "200px" }}
          />
        </Stack>
        <Box
          sx={{
            position: "relative",
            width: "700px",
            height: "auto",
            padding: "10px 0",
            marginLeft: "20px",
          }}
        >
          <img
            src={Vector19Page5}
            alt="vector19"
            style={{ width: "100%", height: "auto" }}
          />
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "55%",
              transform: "translate(-50%, -50%)",
              width: "90%",

              display: "flex",
              flexDirection: "column",
            }}
          >
            <Grid container spacing={4} sx={{ marginLeft: "1%" }}>
              {texts.map((item, index) => (
                <Grid item xs={6} key={index}>
                  <Stack sx={{}}>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        textAlign: "left",
                        marginBottom: "5px",
                      }}
                    >
                      {item.number}. {item.title}
                    </Typography>
                    {item.text.map((text, idx) => (
                      <li
                        key={idx}
                        style={{
                          textAlign: "left",
                          fontWeight: 300,
                          fontSize: "15px",
                        }}
                      >
                        {text}
                      </li>
                    ))}
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
      </Stack>
      <Stack sx={{ m: "10px auto" }}>
        <Typography sx={{ fontWeight: 800 }}>4</Typography>
      </Stack>
    </Stack>
  );
};

export default Page5;
