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

const page18 = () => {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        position: "relative",
        border: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          width: "385px",
          height: "41px",
          marginTop: "43px",
          marginLeft: "33px",
          bgcolor: "#D9E8FF",
          borderRadius: "20px",
        }}
      >
        <Typography
          sx={{
            fontSize: "20px",
            fontWeight: 700,
            color: "#164773",
            marginLeft: "35px",
            marginTop: "5px",
          }}
        >
          4.- GRAMMAR FOCUS:
        </Typography>
      </Box>

      <Typography
        sx={{
          fontSize: "12px",
          fontWeight: 600,
          marginLeft: "33px",
          marginTop: "26px",
        }}
      >
        "Like" and "Don't Like" with "I, You, We, They"
      </Typography>

      <Box
        sx={{
          width: "303.43px",
          border: "2px solid #D9E8FF",
          marginLeft: "33px",
          marginTop: "5px",
        }}
      ></Box>

      <Typography
        sx={{
          fontSize: "12px",
          fontWeight: 600,
          marginLeft: "35px",
          marginTop: "16px",
        }}
      >
        2. Structure:
      </Typography>

      <table
        style={{
          width: "564px",
          height: "360px",
          marginLeft: "33px",
          marginTop: "16px",
          borderCollapse: "collapse",
        }}
      >
        <thead style={{ backgroundColor: "#164773" }}>
          <tr style={{ height: "40px", color: "#F2F2F2" }}>
            <th style={{ width: "80px", border: "1px solid #8988AA" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, fontFamily: "Inter" }}
              >
                Form
              </Typography>
            </th>
            <th style={{ width: "65px", border: "1px solid #8988AA" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, fontFamily: "Inter" }}
              >
                Subject
              </Typography>
            </th>
            <th style={{ width: "56.41px", border: "1px solid #8988AA" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, fontFamily: "Inter" }}
              >
                Verb "Like"
              </Typography>
            </th>
            <th style={{ width: "157px", border: "1px solid #8988AA" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, fontFamily: "Inter" }}
              >
                Usage
              </Typography>
            </th>
            <th style={{ width: "206.39px", border: "1px solid #8988AA" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, fontFamily: "Inter" }}
              >
                Examples
              </Typography>
            </th>
          </tr>
        </thead>
        <tbody style={{ color: "#000000", border: "1px solid #164773" }}>
          <tr style={{ height: "40px" }}>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                Affirmative (Like)
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                I
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                like
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                To express enjoyment or preference
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                “I like apples.”/ <br />
                “They like to play football.”
              </Typography>
            </td>
          </tr>
          <tr style={{ height: "40px" }}>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                You
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                like
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773" }}></td>
          </tr>
          <tr style={{ height: "40px" }}>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                We
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                like
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773" }}></td>
          </tr>
          <tr style={{ height: "40px" }}>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                They
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                don’t <br />
                like
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773" }}></td>
          </tr>
          <tr style={{ height: "40px" }}>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                Negative (Don’t Like)
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                I
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                don’t <br />
                like
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                To express a lack of enjoyment or preference
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                “I don’t like cold weather” <br />/ “We don’t like to wake up
                early.”
              </Typography>
            </td>
          </tr>
          <tr style={{ height: "40px" }}>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                You
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                don’t <br />
                like
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773" }}></td>
          </tr>
          <tr style={{ height: "40px" }}>
            <td style={{ border: "1px solid #164773", height: "40px" }}></td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                We
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                don’t <br />
                like
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773" }}></td>
          </tr>
          <tr style={{ height: "40px" }}>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773", padding: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                They
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773", paddingLeft: "10px" }}>
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, fontFamily: "Inter" }}
              >
                don’t <br />
                like
              </Typography>
            </td>
            <td style={{ border: "1px solid #164773" }}></td>
            <td style={{ border: "1px solid #164773" }}></td>
          </tr>
        </tbody>
      </table>

      <Box
        sx={{
          height: "34px",
          width: "161px",
          marginTop: "14px",
          marginLeft: "27px",
          background: "linear-gradient(to right, #AEAEC1,#C1C1D1,#FFFFFF)",
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 600,
            marginLeft: "12.33px",
            paddingTop: "11.38px",
          }}
        >
          3. Common Mistakes:
        </Typography>
      </Box>

      <Box sx={{ width: "100%" }}>
        <Box sx={{ display: "flex" }}>
          <Typography
            sx={{
              marginTop: "14.19px",
              marginLeft: "27px",
              fontSize: "12px",
              fontWeight: 400,
              height: "30px",
              width: "268.95px",
            }}
          >
            • Using 'like' for negative sentences. Use 'don't like' for
            negatives.
          </Typography>
          <Typography
            sx={{
              marginTop: "14.19px",
              marginLeft: "69.05px",
              fontSize: "12px",
              fontWeight: 400,
              height: "30px",
              width: "268.95px",
            }}
          >
            • Forgetting to use 'don't' in negative sentences.
          </Typography>
        </Box>
        <Box sx={{ display: "flex" }}>
          <Box>
            <Box
              sx={{
                width: "238px",
                height: "62.45px",
                border: "2px solid #FF462D",
                borderRadius: "20px",
                marginLeft: "26.5px",
                marginTop: "25.04px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  width: "203.12px",
                  height: "30px",
                  marginTop: "12.28px",
                  marginLeft: "17.44px",
                }}
              >
                <b
                  style={{
                    fontWeight: 700,
                    fontSize: "12px",
                    color: "#FF462D",
                    fontStyle: "normal",
                  }}
                >
                  Incorrect:{" "}
                </b>{" "}
                I like cold weather. (if you mean the opposite)
              </Typography>
            </Box>
            <Box
              sx={{
                width: "238px",
                height: "62.45px",
                border: "2px solid #00C938",
                borderRadius: "20px",
                marginLeft: "26.5px",
                marginTop: "11.66px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  width: "188.79px",
                  height: "30px",
                  marginTop: "12.28px",
                  marginLeft: "17.44px",
                }}
              >
                <b
                  style={{
                    fontWeight: 700,
                    fontSize: "12px",
                    color: "#00C938",
                    fontStyle: "normal",
                  }}
                >
                  Correct:{" "}
                </b>{" "}
                I don't like cold weather.
              </Typography>
            </Box>
          </Box>
          <Box sx={{ marginLeft: "70.5px" }}>
            <Box
              sx={{
                width: "238px",
                height: "62.45px",
                border: "2px solid #FF462D",
                borderRadius: "20px",
                marginLeft: "19.33px",
                marginTop: "25.04px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  width: "203.12px",
                  height: "30px",
                  marginLeft: "17.44px",
                  marginTop: "12.28px",
                }}
              >
                <b
                  style={{
                    fontWeight: 600,
                    fontSize: "12px",
                    color: "#FF462D",
                    fontStyle: "normal",
                  }}
                >
                  Incorrect:{" "}
                </b>{" "}
                They like getting up early. (if they dislike it)
              </Typography>
            </Box>
            <Box
              sx={{
                width: "237.75px",
                height: "59.65px",
                border: "2px solid #00C938",
                borderRadius: "20px",
                marginLeft: "19.33px",
                justifyContent: "center",
                marginTop: "11.66px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  width: "188.79pxpx",
                  height: "30px",
                  marginTop: "12.86px",
                  marginLeft: "30.98px",
                }}
              >
                <b
                  style={{
                    fontWeight: 600,
                    fontSize: "12px",
                    color: "#00C938",
                    fontStyle: "normal",
                  }}
                >
                  Correct:{" "}
                </b>
                They don't like getting up early.
              </Typography>
            </Box>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>25</Typography>
      </Box>
    </Stack>
  );
};

export default page18;
