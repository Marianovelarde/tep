import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page12_1.png";
import imagen2 from "../../../../assets/imgBookPages/page12_2.png";
import ModalExercises from "../../../ModalExercises/ModalExercises";

const Page12 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        component="div"
        sx={{
          width: "576px",
          minHeight: "51px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          marginTop: "31px",
          marginLeft: "27px",
        }}
      >
        <Typography
          sx={{
            ml: "26px",
            fontWeight: 700,
            fontSize: "20px",
            color: "#164773",
          }}
        >
          6. Possessions and Common Objects
        </Typography>
      </Box>

      <Box
        sx={{ minWidth: "576px", height: "346px", display: "flex", mt: "21px" }}
      >
        <Box sx={{ width: "345.39px", height: "100%", marginLeft: "27px" }}>
          <Box
            sx={{ width: "100%", height: "39px", display: "flex", gap: "10px" }}
          >
            <ModalExercises />
            <Typography
              sx={{ fontSize: "12px", fontWeight: 600, width: "307px" }}
            >
              Vocabulary Exercise: Identify Common personal Objects in a
              classroom and office
            </Typography>
          </Box>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 400,
              width: "323px",
              height: "62px",
              marginTop: "13px",
              marginLeft: "2px",
              lineHeight: "14.63px",
            }}
          >
            Place each word under either "Office Objects" or "Classroom
            Objects". Some words may fit into both categories.
          </Typography>
          <Box
            sx={{
              display: "flex",
              width: "100%",
              justifyContent: "start",
              marginLeft: "2px",
            }}
          >
            <Stack sx={{ width: "50%", height: "auto", display: "flex" }}>
              <ol
                style={{
                  fontWeight: 600,
                  fontSize: "12px",
                  width: "100%",
                  paddingLeft: "15px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14.63px",
                  fontFamily: "Montserrat",
                }}
              >
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Stapler
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Blackboard
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Desk
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Printer
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Pencil
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Whiteboard Marker
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Computer
                  </Typography>
                </li>
              </ol>
            </Stack>
            <Stack sx={{ width: "50%" }}>
              <ol
                start="8"
                style={{
                  fontWeight: 600,
                  fontSize: "12px",
                  width: "100%",
                  paddingLeft: "15px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14.63px",
                  marginTop: 0,
                  fontFamily: "Montserrat",
                }}
              >
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Globe
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Scissors
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Calculator
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Bookshelf
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Eraser
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Notebook
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Projector
                  </Typography>
                </li>
                <li>
                  {" "}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "14.63px",
                    }}
                  >
                    Paper Clips
                  </Typography>
                </li>
              </ol>
            </Stack>
          </Box>
        </Box>

        <Box
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            marginLeft: "12.61px",
          }}
        >
          <img
            style={{ width: "218px", height: "158px" }}
            src={imagen1}
            alt=""
          />
          <img
            style={{ width: "218px", height: "158px" }}
            src={imagen2}
            alt=""
          />
        </Box>
      </Box>

      <table
        style={{
          width: "560px",
          height: "240px",
          border: "1px solid #164773",
          borderCollapse: "collapse",
          position: "absolute",
          top: "506px",
          marginLeft: "29px",
        }}
      >
        <tr>
          <th
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #8988AA",
              backgroundColor: "#164773",
              color: "#FFFFFF",
              fontWeight: 700,
              fontsize: "14px",
              fontFamily: "Montserrat",
              textAlign: "start",
              paddingLeft: "10px",
              borderRadius: "4px, 0px, 0px, 0px",
            }}
          >
            Office objects
          </th>
          <th
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #8988AA",
              backgroundColor: "#164773",
              color: "#FFFFFF",
              fontWeight: 700,
              fontsize: "14px",
              fontFamily: "Montserrat",
              textAlign: "start",
              paddingLeft: "10px",
              borderRadius: "0px, 4px, 0px, 0px",
            }}
          >
            Classroom objects
          </th>
        </tr>
        <tr>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
            }}
          ></td>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
            }}
          ></td>
        </tr>
        <tr>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
            }}
          ></td>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
            }}
          ></td>
        </tr>
        <tr>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
            }}
          ></td>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
            }}
          ></td>
        </tr>
        <tr>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
            }}
          ></td>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
            }}
          ></td>
        </tr>
        <tr>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
              borderRadius: "0px, 0px, 0px, 4px",
            }}
          ></td>
          <td
            style={{
              width: "50%",
              height: "16.6%",
              border: "1px solid #164773",
              borderRadius: "0px, 0px, 4px, 0px",
            }}
          ></td>
        </tr>
      </table>

      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>16</Typography>
      </Box>
    </Stack>
  );
};

export default Page12;
