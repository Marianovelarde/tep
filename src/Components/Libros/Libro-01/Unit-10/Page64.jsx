import {
  Box,
  Container,
  Grid,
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
} from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";

export default function Page64() {
  const rows = [
    {
      aspect: "Form",
      explanation:
        'The present continuous is formed using the present tense of the verb "to be" (am/is/are) followed by the verb with an "-ing" ending.',
      examples: "I am sitting, She is cooking, They are watching",
    },
    {
      aspect: "Usage",
      explanation:
        "This tense is used for actions happening at the moment of speaking.",
      examples: '"I am sitting in the living room." (action happening now)',
    },
    {
      aspect: "Affirmative Sentences",
      explanation: "Subject + am/is/are + verb-ing",
      examples: '"He is reading a book in his bedroom."',
    },
    {
      aspect: "Negative Sentences",
      explanation: "Subject + am/is/are + not + verb-ing",
      examples: '"She is not taking a bath in the bathroom."',
    },
    {
      aspect: "Questions",
      explanation: "Am/Is/Are + subject + verb-ing?",
      examples: '"Are they eating dinner in the dining room?"',
    },
    {
      aspect: "Short Answers",
      explanation: "Yes, subject + am/is/are. / No, subject + am/is/are not.",
      examples: '"Yes, I am." / "No, he is not."',
    },
  ];

  return (
    <Stack
      sx={{
        m: "20px auto",
        minWidth: "900px",
        border: "1px solid lightgray",
        p: "35px 0px 5px",
        maxWidth: "1400px",
      }}
    >
      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          width: "400px",
          height: "50px",
          p: "10px",
          m: "25px 55px",
        }}
      >
        <Typography
          sx={{
            fontSize: "25px",
            m: "auto 40px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
          5.- GRAMMAR FOCUS
        </Typography>
      </Stack>

      <Stack sx={{ width: "800px", m: "0px auto" }}>
        <Typography sx={{ fontWeight: 500 }}>
          Present Continuous for Current Actions Explanation and Examples The
          present continuous tense is used to describe actions that are
          happening at the moment of speaking. It is formed using the present
          tense of the verb "to be" (am/is/are) followed by the "- ing" form of
          the main verb
        </Typography>
      </Stack>

      <TableContainer
        component={Paper}
        sx={{ border: "1px solid gray", width: "800px", m: "25px auto" }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  bgcolor: "#164773",
                  color: "white",
                  borderRight: "1px solid gray",
                }}
              >
                Aspect
              </TableCell>
              <TableCell
                sx={{
                  bgcolor: "#164773",
                  color: "white",
                  borderRight: "1px solid gray",
                }}
              >
                Explanation
              </TableCell>
              <TableCell sx={{ bgcolor: "#164773", color: "white" }}>
                Examples
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index}>
                <TableCell
                  sx={{
                    fontWeight: "600",
                    borderRight: "1px solid gray",
                    borderBottom: "1px solid gray",
                  }}
                >
                  {row.aspect}
                </TableCell>
                <TableCell
                  sx={{
                    fontWeight: "600",
                    borderRight: "1px solid gray",
                    borderBottom: "1px solid gray",
                  }}
                >
                  {row.explanation}
                </TableCell>
                <TableCell
                  sx={{ fontWeight: "600", borderBottom: "1px solid gray" }}
                >
                  {row.examples}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Stack
        sx={{ display: "flex", flexDirection: "row", m: "50px 60px 20px" }}
      >
        <ModalExercises />
        <Typography sx={{ ml: "25px", width: "700px" }}>
          Fill in the blanks with the correct form of the present continous
          tense of the verbs in brackets.
        </Typography>
      </Stack>

      <Stack
        sx={{
          m: "0px 80px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
        }}
      >
        <Box sx={{ width: "370px" }}>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Typography sx={{ fontWeight: 500, lineHeight: "30px" }}>
                <strong>1.</strong>I{" "}
                <TextField
                  sx={{ mt: "-3px", width: "60px" }}
                  variant="standard"
                />{" "}
                (sit) on the sofa right now.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography sx={{ fontWeight: 500, lineHeight: "30px" }}>
                <strong>2.</strong> He{" "}
                <TextField
                  sx={{ mt: "-3px", width: "60px" }}
                  variant="standard"
                />{" "}
                (read) a book in his bedroom.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
                <strong>3.</strong> They{" "}
                <TextField
                  sx={{ mt: "-3px", width: "60px" }}
                  variant="standard"
                />{" "}
                (eat) dinner in the dining room.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
                <strong>4.</strong>She{" "}
                <TextField
                  sx={{ mt: "-3px", width: "60px" }}
                  variant="standard"
                />{" "}
                (take) a bath in the bathroom.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
                <strong>5.</strong>We{" "}
                <TextField
                  sx={{ mt: "-3px", width: "60px" }}
                  variant="standard"
                />{" "}
                (study) at the kitchen table.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
                <strong>6.</strong>My brother
                <TextField
                  sx={{ mt: "-3px", width: "60px" }}
                  variant="standard"
                />{" "}
                (play) video games in the living room.
              </Typography>
            </Grid>
          </Grid>
        </Box>
        <Box sx={{ ml: "60px", width: "330px" }}>
          <Grid item xs={12}>
            <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
              <strong>7.</strong>The cat
              <TextField
                sx={{ mt: "-3px", width: "60px" }}
                variant="standard"
              />{" "}
              (sleep) under the bed.
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
              <strong>8.</strong>You{" "}
              <TextField
                sx={{ mt: "-3px", width: "60px" }}
                variant="standard"
              />{" "}
              (watch) television in the living room.
            </Typography>
          </Grid>{" "}
          <Grid item xs={12}>
            <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
              <strong>9.</strong>It{" "}
              <TextField
                sx={{ mt: "-3px", width: "60px" }}
                variant="standard"
              />{" "}
              (rain) outside right now.
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography sx={{ fontWeight: 500, lineHeight: "40px" }}>
              <strong>10.</strong>My parents{" "}
              <TextField
                sx={{ mt: "-3px", width: "60px" }}
                variant="standard"
              />{" "}
              (talk) in their bedroom.
            </Typography>
          </Grid>
        </Box>
      </Stack>
      <Stack sx={{ m: "50px auto 10px" }}>
        <Typography sx={{ fontWeight: 700 }}>104</Typography>
      </Stack>
    </Stack>
  );
}
