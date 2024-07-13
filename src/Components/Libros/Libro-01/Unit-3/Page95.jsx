import {
  Box,
  Divider,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";

export default function Page95() {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.down("md"));
  const xs = useMediaQuery(theme.breakpoints.down("sm"));

  const frequencyData = [
    {
      adverb: "Always",
      percentage: "100%",
      example: '"I always wake up early."',
      meaning: "Indicates something happens all the time.",
    },
    {
      adverb: "Usually",
      percentage: "80%",
      example: '"She usually drinks tea in the morning."',
      meaning: "Something happens most of the time.",
    },
    {
      adverb: "Often",
      percentage: "60%",
      example: '"They often go to the park."',
      meaning: "Indicates regular occurrence, but not all the time.",
    },
    {
      adverb: "Sometimes",
      percentage: "40%",
      example: '"We sometimes watch movies on weekends."',
      meaning: "Occurs at regular intervals, but less than often.",
    },
    {
      adverb: "Hardly Ever",
      percentage: "20%",
      example: '"He hardly ever eats out."',
      meaning:
        "Not happening often (Hardly Ever means even less frequent than Rarely/seldom).",
    },
    {
      adverb: "Never",
      percentage: "0%",
      example: '"She never arrives late."',
      meaning: "Indicates something does not happen at all.",
    },
  ];

  return (
    <Stack
      sx={{
        m: "35px auto",
        minWidth: "1000px",
        border: "1px solid lightgray",
        p: "35px 0px 5px",
        maxWidth: md ? "100%" : "1800px",
      }}
    >
      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          width: md ? "90%" : "90%",
          height: "50px",
          p: "10px",
          m: "0px auto ",
        }}
      >
        <Typography
          sx={{
            fontSize: "25px",
            m: "5px 50px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
          9.- COMMON ADVERBS OF FREQUENCY:
        </Typography>
      </Stack>
      <Stack sx={{ m: "35px auto", maxWidth: "900px" }}>
        <TableContainer
          component={Paper}
          sx={{ boxShadow: "none", border: "1px solid gray" }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    fontSize: "16px",
                    bgcolor: "#164773",
                    color: "white",
                    fontWeight: 600,
                    borderRight: "1px solid gray",
                    m: "0px 15px",
                  }}
                >
                  Frequency Adverb
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "16px",
                    bgcolor: "#164773",
                    color: "white",
                    fontWeight: 600,
                    borderRight: "1px solid gray",
                    m: "0px 15px",
                  }}
                >
                  {" "}
                  Percentage
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "16px",
                    bgcolor: "#164773",
                    color: "white",
                    fontWeight: 600,
                    borderRight: "1px solid gray",
                    m: "0px 15px",
                  }}
                >
                  Example
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "16px",
                    bgcolor: "#164773",
                    color: "white",
                    fontWeight: 600,
                    borderRight: "1px solid gray",
                    m: "0px 15px",
                  }}
                >
                  Meaning
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {frequencyData.map((row, index) => (
                <TableRow key={index}>
                  <TableCell
                    sx={{
                      fontSize: "14px",
                      fontWeight: 600,
                      borderRight: "1px solid gray",
                      borderBottom: "1px solid gray",
                    }}
                  >
                    {row.adverb}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "14px",
                      fontWeight: 600,
                      borderRight: "1px solid gray",
                      borderBottom: "1px solid gray",
                    }}
                  >
                    {row.percentage}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "14px",
                      fontWeight: 600,
                      borderRight: "1px solid gray",
                      borderBottom: "1px solid gray",
                    }}
                  >
                    {row.example}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "14px",
                      fontWeight: 600,
                      borderBottom: "1px solid gray",
                      width: "250px",
                    }}
                  >
                    {row.meaning}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>

      <Typography sx={{ fontSize: "18px", m: "35px 60px", fontWeight: "700" }}>
        3. Placement in Sentences:
      </Typography>

      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-around",
        }}
      >
        <Typography sx={{ fontWeight: 500, width: "350px" }}>
          • Before the main verb: They usually play soccer.
        </Typography>
        <Typography sx={{ fontWeight: 500, width: "350px", ml: "35px" }}>
          • After the verb "to be": He is always happy
        </Typography>
      </Stack>
      <Stack
        sx={{ m: "10px auto", height: "5px", bgcolor: "#D9E8FF", width: "90%" }}
      />
      <Stack sx={{ fisplay: "flex", flexDirection: "row", m: "10px auto" }}>
        <Stack sx={{}}>
          <Stack sx={{ display: "flex", flexDirection: "row", m: "25px 10px" }}>
            <ModalExercises />
            <Typography
              sx={{ m: "auto 25px", fontWeight: 700, fontSize: "20px" }}
            >
              4. Practice Exercises
            </Typography>
          </Stack>
          <Stack>
            <Typography
              sx={{
                fontWeight: 400,
                m: "5px 35px ",
                width: "320px",
                fontSize: "20px",
              }}
            >
              Fill in the blanks with the correct adverb of frequency:
            </Typography>
            <Stack>
              <Stack my={2} sx={{ ml: "25px", fontSize: "16px" }}>
                <Typography sx={{ fontWeight: 400 }}>
                  <strong>1.</strong> I
                  <TextField
                    variant="standard"
                    inputProps={{
                      style: { width: "60px", margin: "auto 10px" },
                    }}
                  />
                  (often) go to bed late.
                </Typography>
              </Stack>
              <Stack my={2} sx={{ ml: "25px", fontSize: "16px" }}>
                <Typography sx={{ fontWeight: 400 }}>
                  <strong>2.</strong> She
                  <TextField
                    variant="standard"
                    inputProps={{ style: { width: "60px", margin: "0 10px" } }}
                  />
                  (never) skips breakfast.
                </Typography>
              </Stack>
              <Stack my={2} sx={{ ml: "25px", fontSize: "16px" }}>
                <Typography sx={{ fontWeight: 400 }}>
                  <strong>3.</strong> They
                  <TextField
                    variant="standard"
                    inputProps={{ style: { width: "60px", margin: "0 10px" } }}
                  />
                  (sometimes) walk to school.
                </Typography>
              </Stack>
              <Stack my={2} sx={{ ml: "25px", fontSize: "16px" }}>
                <Typography sx={{ fontWeight: 400 }}>
                  <strong>4.</strong> We
                  <TextField
                    variant="standard"
                    inputProps={{ style: { width: "60px", margin: "0 10px" } }}
                  />
                  (always) start our <br /> meetings on time.
                </Typography>
              </Stack>
              <Typography
                variant="h6"
                mt={2}
                sx={{ fontWeight: 400, width: "400px", ml: "25px" }}
              >
                Create sentences using adverbs of frequency:
              </Typography>
              <Stack my={2} sx={{ ml: "25px" }}>
                <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                  1. (Use 'rarely')
                </Typography>
              </Stack>
              <Stack my={2} sx={{ ml: "25px" }}>
                <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                  2. (Use 'usually')
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
        <Stack>
          <Stack sx={{ width: "500px" }}>
            <Stack
              sx={{
                background:
                  "linear-gradient(to left ,#FFFFFF, #E8E8EA, #AEAEC1)",
                height: "50px",
                width: md ? "100%" : "470px",
                m: "60px 20px 40px",
              }}
            >
              <Typography
                sx={{
                  m: "auto 25px",
                  fontWeight: 700,
                  fontSize: md ? "16px" : "20px",
                }}
              >
                5. Common Mistakes:
              </Typography>
            </Stack>
            <Typography
              sx={{
                width: "450px",
                fontSize: "18px",
                fontWeight: 500,
                m: "10px 5px 10px 25px",
              }}
            >
              • Misplacing the adverb of frequency can change the meaning of the
              sentence or make it grammatically incorrect.{" "}
            </Typography>

            <Stack>
              <Stack
                sx={{
                  border: "3px solid red",
                  height: "100px",
                  justifyContent: "center",
                  borderRadius: "30px",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  px: 2,
                  width: xs ? "100%" : "450px",
                  m: "35px auto",
                }}
              >
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: "red",
                    mr: 1,
                    fontSize: xs ? "16px" : "20px",
                    mt: "-25px",
                  }}
                >
                  • Incorrect:
                </Typography>
                <Typography
                  sx={{
                    color: "black",
                    fontSize: xs ? "16px" : "18px",
                    fontWeight: 500,
                  }}
                >
                  I wake up always <br /> early. (Adverb misplaced).{" "}
                </Typography>
              </Stack>
              <Stack
                sx={{
                  border: "3px solid #00C938",
                  height: "100px",
                  justifyContent: "center",
                  borderRadius: "30px",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  px: 2,
                  width: xs ? "100%" : "450px",
                  m: "35px auto",
                }}
              >
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: "#00C938",
                    mr: 1,
                    fontSize: xs ? "16px" : "20px",
                  }}
                >
                  • Correct:
                </Typography>
                <Typography
                  sx={{
                    color: "black",
                    fontSize: xs ? "16px" : "20px",
                    fontWeight: 500,
                  }}
                >
                  I always wake up early.
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
      <Stack sx={{ m: "10px auto", fontWeight: 700 }}>
        <Typography>29</Typography>
      </Stack>
    </Stack>
  );
}
