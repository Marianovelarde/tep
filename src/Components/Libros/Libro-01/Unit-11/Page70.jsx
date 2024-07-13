import {
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";

const Page70 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "576px",
          height: "100%",
          paddingTop: "55px",
          paddingX: "27px",
          display: "flex",
          flexDirection: "column",
          gap: "30px",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "11px" }}>
          <ModalExercises />
          <Typography
            sx={{ fontSize: "12px", fontWeight: 600, lineHeight: "14.63px" }}
          >
            Complete the sentences using the correct adverb of degree from the
            table above.
          </Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          <Box
            sx={{
              width: "230px",
              display: "flex",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b>1.</b> The book was _______ long, so I couldn't finish it in
              one day.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b>2.</b> This coffee is _______ strong for my taste.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b>3.</b> They were _______ pleased with the results of the test.
            </Typography>
          </Box>
          <Box
            sx={{
              width: "230px",
              display: "flex",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b>4.</b> The room is _______ small for such a large meeting.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b>5.</b> She speaks English _______ well for a beginner.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b>6.</b> It was _______ cold outside, so they decided to stay in.
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Box
            sx={{
              width: "309px",
              height: "41px",
              borderRadius: "20px",
              bgcolor: "#D9E8FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginLeft: "5px",
            }}
          >
            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: 700,
                lineHeight: "24.38px",
                color: "#164773",
              }}
            >
              6.- GRAMMAR FOCUS
            </Typography>
          </Box>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 600,
              lineHeight: "14.63px",
              marginLeft: "17px",
            }}
          >
            Can / Can’t for Different purposes
          </Typography>
          <TableContainer sx={{ width: "572px", border: "1px solid #8988AA" }}>
            <Table>
              <TableHead>
                <TableRow sx={{ height: "40px", bgcolor: "#164773" }}>
                  <TableCell
                    sx={{
                      width: "134px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 700,
                        fontFamily: "Inter",
                        color: "#FFFFFF",
                        lineHeight: "18px",
                      }}
                    >
                      Use
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "176px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 700,
                        fontFamily: "Inter",
                        color: "#FFFFFF",
                        lineHeight: "18px",
                      }}
                    >
                      Example Sentence 1
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "235px",
                      height: "100%",
                      padding: 0,
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 700,
                        fontFamily: "Inter",
                        color: "#FFFFFF",
                        lineHeight: "18px",
                      }}
                    >
                      Example Sentence 1
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow sx={{ height: "40px" }}>
                  <TableCell
                    sx={{
                      width: "134px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      'Can' for Ability
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "176px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      I <b>can</b> speak Spanish fluently.
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "235px",
                      height: "100%",
                      padding: 0,
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      She <b>can</b> play the piano beautifully.
                    </Typography>
                  </TableCell>
                </TableRow>
                <TableRow sx={{ height: "40px" }}>
                  <TableCell
                    sx={{
                      width: "134px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      'Can' for Permission
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "176px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      <b>Can</b> I use your phone?
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "235px",
                      height: "100%",
                      padding: 0,
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      <b>Can</b> we leave early today?
                    </Typography>
                  </TableCell>
                </TableRow>
                <TableRow sx={{ height: "40px" }}>
                  <TableCell
                    sx={{
                      width: "134px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      'Can't' for Inability
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "176px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      He <b>can't</b> swim.
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "235px",
                      height: "100%",
                      padding: 0,
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      They <b>can't</b> understand French.
                    </Typography>
                  </TableCell>
                </TableRow>
                <TableRow sx={{ height: "40px" }}>
                  <TableCell
                    sx={{
                      width: "134px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      'Can't' for Prohibition
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "176px",
                      height: "100%",
                      padding: 0,
                      borderRight: "1px solid #8988AA",
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      You <b>can't</b> smoke here.
                    </Typography>
                  </TableCell>
                  <TableCell
                    sx={{
                      width: "235px",
                      height: "100%",
                      padding: 0,
                      paddingLeft: "7px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 400,
                        fontFamily: "Inter",
                        lineHeight: "18px",
                      }}
                    >
                      We <b>can't</b> park in this area.
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Box
            sx={{
              display: "flex",
              gap: "11px",
              alignItems: "center",
              width: "100%",
            }}
          >
            <ModalExercises />
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                lineHeight: "14.63px",
                width: "431px",
              }}
            >
              Rearrange the words to form correct sentences using 'can' or
              'can't'.
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              paddingLeft: "47px",
              gap: "5 px",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              1. _speak / can / I / English_{" "}
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              2. _we / the / can't / park / in / play_{" "}
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              3. _can / drive / she / a / car_{" "}
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              4. _can't / I / early / up / wake_
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              5. _you / can / tonight / come / over_{" "}
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              6. _they / in / can't / the / library / talk_
            </Typography>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>114</Typography>
      </Box>
    </Stack>
  );
};

export default Page70;
