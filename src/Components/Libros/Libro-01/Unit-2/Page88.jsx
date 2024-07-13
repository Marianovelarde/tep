import React from "react";
import {
  Grid,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import ImgAula from "../../../../assets/ImgLibro1/Unit-2/ImgAula.png";
import IconBrain from "../../../../assets/ImgLibro1/Unit-2/IconBrain.svg";

export default function Page88() {
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const md = useMediaQuery(theme.breakpoints.down("md"));

  const data = [
    {
      pluralType: "Regular Plurals",
      rules: [
        { rule: 'Add "s"', examples: "Book → books, car → cars" },
        {
          rule: 'Add "es" for sibilant sounds (-s, -ss, -sh, -ch, -x, -z)',
          examples: "Box → boxes, bush → bushes",
        },
        {
          rule: 'Change "y" to "ies" (consonant before "y")',
          examples: "Baby → babies, city → cities",
        },
      ],
    },
    {
      pluralType: "Irregular Plurals",
      rules: [
        { rule: "Change vowel sound", examples: "man → men, foot → feet" },
        {
          rule: "Change entire word/keep the same",
          examples: "child → children, sheep → sheep",
        },
        { rule: 'Add "en"', examples: "ox → oxen" },
        {
          rule: "Follow rules of original languages",
          examples: "cactus → cacti, criterion → criteria",
        },
      ],
    },
  ];

  return (
    <Stack
      sx={{
        m: "35px auto",
        minWidth: "300px",
        border: "1px solid lightgray",
        p: "35px 35px 5px",
        maxWidth: md ? "100%" : "1800px",
      }}
    >
      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          width: md ? "90%" : "100%",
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
          7. WRITING EXERCISE
        </Typography>
      </Stack>

      <Stack
        sx={{
          display: "flex",
          flexDirection: md ? "column" : "row",
          m: "40px",
        }}
      >
        <Stack sx={{ m: "35px 20px", display: "flex", flexDirection: "row" }}>
          <ModalExercises sx={{ m: "" }} />
          <Typography
            sx={{
              m: md ? "auto 20px" : "5px 35px 0px 25px",
              width: md ? "auto" : "420px",
            }}
          >
            Look around the classroom and write down five objects you see.
          </Typography>
        </Stack>
        <Stack sx={{ m: { xs: "auto" } }}>
          <img src={ImgAula} alt="foto" style={{ width: "350px" }} />
        </Stack>
      </Stack>
      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          height: "50px",
          p: "10px",
          width: { xs: "90%" },
        }}
      >
        <Typography
          sx={{
            fontSize: md ? "14px" : "25px",
            m: xs ? "auto" : "5px 40px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
          8. GRAMMAR: SINGULAR AND PLURAL NOUNS
        </Typography>
      </Stack>
      <Stack
        sx={{
          bgcolor: "#FFDA7B",
          height: md ? "110px" : "130px",
          borderRadius: "12px",
          m: "40px 35px",
          p: "5px",
        }}
      >
        <Stack sx={{ display: "flex", flexDirection: "row" }}>
          <Typography
            sx={{ m: "20px 20px 15px 35px", fontSize: md ? "16px" : "20px" }}
          >
            Total Tips:
          </Typography>
          <img
            src={IconBrain}
            alt="icon"
            style={{ width: "50px", marginTop: "-10px" }}
          />
        </Stack>
        <Typography
          sx={{
            marginLeft: "30px",
            fontSize: md ? "10px" : "18px",
            fontWeight: 400,
          }}
        >
          keep in mind that only nouns can change from singular to plural
        </Typography>
      </Stack>
      <Stack
        sx={{
          border: "1px solid #164773",
          m: "45px 5px",
          borderBottom: "none",
          overflowX: "auto",
        }}
      >
        <TableContainer>
          <Table sx={{ minWidth: "100%" }}>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    bgcolor: "#164773",
                    color: "white",
                    fontSize: md ? "12px" : "18px",
                    fontWeight: 600,
                    borderRight: "1px solid  gray",
                  }}
                >
                  Plural Type
                </TableCell>
                <TableCell
                  sx={{
                    bgcolor: "#164773",
                    color: "white",
                    fontSize: md ? "12px" : "18px",
                    fontWeight: 600,
                    borderRight: "1px solid  gray",
                  }}
                >
                  Rule
                </TableCell>
                <TableCell
                  sx={{
                    bgcolor: "#164773",
                    color: "white",
                    fontSize: md ? "12px" : "18px",
                    fontWeight: 600,
                    borderRight: "1px solid  gray",
                  }}
                >
                  Examples
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((section, sectionIndex) => (
                <React.Fragment key={sectionIndex}>
                  {section.rules.map((rule, ruleIndex) => (
                    <TableRow key={ruleIndex}>
                      {ruleIndex === 0 && (
                        <TableCell
                          rowSpan={section.rules.length}
                          sx={{
                            fontWeight: 600,
                            fontSize: md ? "12px" : "18px",
                            borderRight: "1px solid #164773",
                            borderBottom: "1px solid #164773",
                            verticalAlign: "center",
                            borderRight: "1px solid  #164773",
                          }}
                        >
                          {section.pluralType}
                        </TableCell>
                      )}
                      <TableCell
                        sx={{
                          fontWeight: 400,
                          fontSize: md ? "12px" : "18px",
                          borderRight: "1px solid #164773",
                          borderBottom: "1px solid #164773",
                        }}
                      >
                        {rule.rule}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 400,
                          fontSize: md ? "12px" : "18px",
                          borderBottom: "1px solid #164773",
                        }}
                      >
                        {rule.examples}
                      </TableCell>
                    </TableRow>
                  ))}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
      <Stack sx={{ m: "15px auto", fontWeigth: 700 }}>
        <Typography>17</Typography>
      </Stack>
    </Stack>
  );
}
