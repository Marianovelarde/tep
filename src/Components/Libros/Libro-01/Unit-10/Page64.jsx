import {
  Box,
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

        width: "630px",
        height: "842px",
        border: "1px solid ",
      }}
    >
      <Box sx={{
        width: "552px",
        ml: "33px"
      }}>
        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "244px",
            height: "41px",
            p: "6px",
            mt: "44px",

          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              m: "auto",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            5.- GRAMMAR FOCUS
          </Typography>
        </Stack>

        <Stack sx={{ mt: "18px" }}>
          <Typography sx={{ fontWeight: 500, fontSize: "12px", textAlign: "justify" }}>
            Present Continuous for Current Actions Explanation and Examples The
            present continuous tense is used to describe actions that are
            happening at the moment of speaking. It is formed using the present
            tense of the verb "to be" (am/is/are) followed by the "- ing" form of
            the main verb
          </Typography>
        </Stack>

        <TableContainer
          component={Paper}
          sx={{ border: "1px solid gray", width: "567px", m: "25px auto" }}
        >
          <Table>
            <TableHead sx={{
              height: "40px"
            }}>
              <TableRow >
                <TableCell
                  sx={{
                    bgcolor: "#164773",
                    color: "white",
                    borderRight: "1px solid gray",
                    p:"10px"
                  }}
                >
                  Aspect
                </TableCell>
                <TableCell
                  sx={{
                    bgcolor: "#164773",
                    color: "white",
                    borderRight: "1px solid gray",
                    p:"10px"

                  }}
                >
                  Explanation
                </TableCell>
                <TableCell
                  sx={{
                    bgcolor: "#164773",
                    color: "white",
                    p:"10px"

                  }}>
                  Examples
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, index) => (
                <TableRow key={index}>
                  <TableCell
                    sx={{
                      fontSize: "12px",
                      fontWeight: "400",
                      borderRight: "1px solid gray",
                      borderBottom: "1px solid gray",
                      textAlign: "left",
                      verticalAlign: "top",
                      m: "0px",
                      p: "4px 0px 0px 8px",
                      width: "84px"

                    }}
                  >
                    {row.aspect}
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "280px",
                      fontSize: "12px",
                      fontWeight: "400",
                      borderRight: "1px solid gray",
                      borderBottom: "1px solid gray",
                      textAlign: "left",
                      verticalAlign: "top",
                      m: "0px",
                      p: "4px 0px 0px 8px",
                    }}
                  >
                    {row.explanation}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "12px",
                      fontWeight: "400",
                      borderBottom: "1px solid gray",
                      textAlign: "left",
                      verticalAlign: "top",
                      m: "0px",
                      p: "10px 8px 0px 8px",
                      width: "203px"
                    }}
                  >
                    {row.examples}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Stack
          sx={{ display: "flex", flexDirection: "row", mt: "51px", }}
        >
          <ModalExercises />
          <Typography sx={{ ml: "25px", width: "700px", fontSize: "12px" }}>
            Fill in the blanks with the correct form of the present continous
            tense of the verbs in brackets.
          </Typography>
        </Stack>

        <Stack
          sx={{

            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            width: "567px",
            height:"156px"
          }}
        >
          <Box sx={{ width: "272px", mt: "28px", }}>
            <Grid container spacing={1}>
                <Grid item xs={12}>
                  <Typography sx={{ fontWeight: 500, fontSize: "12px", lineHeight:"10px",width: "280px"}}>
                    <strong>1.</strong>I{" "}
                    <TextField
                      sx={{ bottom: "22px", mb:"-16px", width: "60px", fontSize: "12px" }}
                      variant="standard"
                    />{" "}
                    (sit) on the sofa right now.
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography sx={{ fontWeight: 500, fontSize: "12px", lineHeight:"0px",width: "280px" }}>
                    <strong>2.</strong> He{" "}
                    <TextField
                      sx={{ bottom: "26px", mb:"-16px", width: "60px", fontSize: "12px" }}
                      variant="standard"
                    />
                    (read) a book in his bedroom.
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography sx={{ fontWeight: 500, fontSize: "12px", lineHeight:"0px",width: "280px"}}>
                    <strong>3.</strong> They{" "}
                    <TextField
                      sx={{ bottom: "22px", mb:"-16px", width: "60px", fontSize: "12px" }}
                      variant="standard"
                    />{" "}
                    (eat) dinner in the dining room.
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography sx={{ fontWeight: 500, fontSize: "12px" , lineHeight:"10px",width: "280px"}}>
                    <strong>4.</strong>She{" "}
                    <TextField
                      sx={{ bottom: "22px", mb:"-16px", width: "60px", fontSize: "12px", lineHeight:"0px", }}
                      variant="standard"
                    />{" "}
                    (take) a bath in the bathroom.
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography sx={{ fontWeight: 500, fontSize: "12px", lineHeight:"10px",width: "280px"}}>
                    <strong>5.</strong>We{" "}
                    <TextField
                      sx={{ bottom: "22px", mb:"-16px", width: "60px", fontSize: "12px" }}
                      variant="standard"
                    />{" "}
                    (study) at the kitchen table.
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography sx={{ fontWeight: 500, fontSize: "12px" , lineHeight:"0px",width: "280px"}}>
                    <strong>6.</strong>My brother
                    <TextField
                      sx={{ bottom: "26px", mb:"-16px", width: "60px", fontSize: "12px" }}
                      variant="standard"
                    />{" "}
                    (play) video games in the living room.
                  </Typography>
                </Grid>

            </Grid>
          </Box>
          <Box sx={{ ml: "60px", width: "244px", mt: "28px", }}>
            <Grid item xs={12}>
              <Typography sx={{ fontWeight: 500,  fontSize: "12px" , lineHeight:"12px"}}>
                <strong>7.</strong>The cat
                <TextField
                  sx={{ bottom: "22px", mb:"-16px", width: "60px", fontSize: "12px" }}
                  variant="standard"
                />{" "}
                (sleep) under the bed.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography sx={{  fontWeight: 500, fontSize: "12px" , lineHeight:"12px" }}>
                <strong>8.</strong>You{" "}
                <TextField
                  sx={{ bottom: "22px", mb:"-16px", width: "60px", fontSize: "12px" }}
                  variant="standard"
                />{" "}
                (watch) television in the living room.
              </Typography>
            </Grid>{" "}
            <Grid item xs={12}>
              <Typography sx={{ fontWeight: 500, fontSize: "12px" , lineHeight:"12px"}}>
                <strong>9.</strong>It{" "}
                <TextField
                  sx={{ bottom: "22px", mb:"-16px", width: "60px", fontSize: "12px" }}
                  variant="standard"
                />{" "}
                (rain) outside right now.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography sx={{ fontWeight: 500, fontSize: "12px" , lineHeight:"10px"}}>
                <strong>10.</strong>My parents{" "}
                <TextField
                  sx={{ bottom: "22px", mb:"-16px", width: "60px", fontSize: "12px" }}
                  variant="standard"
                />{" "}
                (talk) in their bedroom.
              </Typography>
            </Grid>
          </Box>
        </Stack>
      </Box>
      <Stack sx={{ m: "60px auto 5px" }}>
      <Box
        sx={{
          textAlign: "center",
          position: "absolute",
          bottom: "148px",
          alignItems:"center",
          left:"539px"
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>104</Typography>
      </Box>
      </Stack>
    </Stack>
  );
}
