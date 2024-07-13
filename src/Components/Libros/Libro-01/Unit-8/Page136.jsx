import {
  Box,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page136_1.png";

const Page136 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "574px",
          height: "100%",
          paddingTop: "42px",
          margin: "auto",
        }}
      >
        <Box
          sx={{
            display: "flex",
            height: "41px",
            gap: "11px",
            alignItems: "center",
            paddingLeft: "12px",
          }}
        >
          <ModalExercises />
          <Box
            sx={{
              width: "302px",
              height: "41px",
              borderRadius: "20px",
              bgcolor: "#D9E8FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
              1.- Listen and Practice
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "42px",
          }}
        >
          <img
            style={{ width: "270.5px", height: "172.85px" }}
            src={imagen1}
            alt=""
          />
          <Box
            sx={{
              height: "179px",
              width: "265px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 600, color: "#1B00FF" }}>Alex:</b> "Hi,
              Maria. How was your weekend?"
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              <b style={{ fontWeight: 600, color: "#FFB900" }}>Maria:</b>{" "}
              "Hello, Alex. It was quite relaxing. I spent time gardening."
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              <b style={{ fontWeight: 600, color: "#1B00FF" }}>Alex:</b> "Did
              you do anything on Saturday?"
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              <b style={{ fontWeight: 600, color: "#FFB900 " }}>Maria:</b> "Yes,
              I visited a friend in the morning and cooked a new recipe for
              dinner."
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              <b style={{ fontWeight: 600, color: "#1B00FF" }}>Alex:</b> "Sounds
              nice. What about Sunday?"
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              <b style={{ fontWeight: 600, color: "#FFB900 " }}>Maria:</b> "On
              Sunday, I read a book and then went for a long walk in the park."
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              <b style={{ fontWeight: 600, color: "#1B00FF" }}>Alex:</b>{" "}
              "Lovely! I should have joined you for the walk."
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14.63px",
                textAlign: "justify",
              }}
            >
              <b style={{ fontWeight: 600, color: "#FFB900 " }}>Maria:</b>{" "}
              "Definitely! Next time, I'll invite you."
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            width: "302px",
            height: "41px",
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "51px",
            marginLeft: "8px",
          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: "24.38px",
              color: "#164773",
              width: "183px",
            }}
          >
            2.- Grammar Plus
          </Typography>
        </Box>

        <List
          sx={{
            width: "556px",
            height: "200px",
            padding: 0,
            marginTop: "39px",
            border: "1px solid #8988AA",
          }}
        >
          <ListItem
            sx={{
              width: "100%",
              height: "40px",
              padding: 0,
              borderBottom: "1px solid #8988AA",
            }}
          >
            <ListItemText
              sx={{
                width: "118px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                bgcolor: "#164773",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 700,
                  lineHeight: "18px",
                  color: "#FFFFFF",
                  fontFamily: "Inter",
                }}
              >
                Form
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "178px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                bgcolor: "#164773",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 700,
                  lineHeight: "18px",
                  color: "#FFFFFF",
                  fontFamily: "Inter",
                }}
              >
                Usage
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "260px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                bgcolor: "#164773",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 700,
                  lineHeight: "18px",
                  color: "#FFFFFF",
                  fontFamily: "Inter",
                }}
              >
                Example
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem
            sx={{
              width: "100%",
              height: "40px",
              padding: 0,
              borderBottom: "1px solid #8988AA",
            }}
          >
            <ListItemText
              sx={{
                width: "118px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 600,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                Was
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "178px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                -Firts person singular (I)
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "260px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                I was tired after the trip.
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem
            sx={{
              width: "100%",
              height: "40px",
              padding: 0,
              borderBottom: "1px solid #8988AA",
            }}
          >
            <ListItemText
              sx={{
                width: "118px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 600,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              ></Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "178px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                -Third person singular (he,she, it)
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "260px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                She was excited about the concert.
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem
            sx={{
              width: "100%",
              height: "40px",
              padding: 0,
              borderBottom: "1px solid #8988AA",
            }}
          >
            <ListItemText
              sx={{
                width: "118px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 600,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                Was
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "178px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                -Second person singular <br /> and plural (you)
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "260px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                You weren’t at the party.
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem sx={{ width: "100%", height: "40px", padding: 0 }}>
            <ListItemText
              sx={{
                width: "118px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 600,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              ></Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "178px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                -First and third person <br /> plural (we,they)
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "260px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                We were at the beach all day. <br />
                They were happy with the results.
              </Typography>
            </ListItemText>
          </ListItem>
        </List>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>83</Typography>
      </Box>
    </Stack>
  );
};

export default Page136;
