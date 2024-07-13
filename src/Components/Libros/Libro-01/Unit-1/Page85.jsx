import {
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import volume from "../../../../assets/imgBookPages/blueVolume.png";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import imagen1 from "../../../../assets/imgBookPages/page85_1.png";
import imagen2 from "../../../../assets/imgBookPages/page85_2.png";
import imagen3 from "../../../../assets/imgBookPages/page85_3.png";

const Page85 = () => {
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
      <Typography
        sx={{
          width: "220px",
          height: "24px",
          fontSize: "20px",
          fontWeight: 700,
          marginLeft: "205px",
          marginTop: "38px",
        }}
      >
        REAL-LIFE ENGLISH
      </Typography>

      <Box
        component="div"
        sx={{
          width: "576px",
          minHeight: "41px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "start",
          marginTop: "35px",
          marginLeft: "27px",
        }}
      >
        <Typography
          sx={{
            ml: "41px",
            fontWeight: 700,
            fontSize: "20px",
            color: "#164773",
            marginTop: "5px",
          }}
        >
          1.- Greetings and Introductions
        </Typography>
      </Box>

      <Box
        sx={{
          width: "576px",
          height: "138.8px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          marginLeft: "27px",
          marginTop: "21px",
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 600,
            height: "15px",
            width: "308px",
            marginTop: "22px",
            marginLeft: "16px",
          }}
        >
          Pronunciation Exercise: Intonation Patterns
        </Typography>
        <Box
          sx={{
            width: "100%",
            height: "40px",
            display: "flex",
            marginTop: "23px",
          }}
        >
          <Box sx={{ marginLeft: "16px" }}>
            <ModalExercises />
          </Box>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 400,
              lineHeight: "14.63px",
              width: "322px",
              height: "39px",
              marginLeft: "9px",
            }}
          >
            Listen and repeat these greetings with the correct intonation:{" "}
            <b style={{ fontWeight: 700, fontSize: "12px" }}>
              "Good morning!", "How are you?"
            </b>
          </Typography>
          <img
            style={{ width: "18px", height: "18px", marginTop: "6px" }}
            src={volume}
            alt=""
          />
        </Box>
      </Box>

      <Box
        sx={{
          width: "576px",
          height: "500.83px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          position: "relative",
          marginLeft: "27px",
          marginTop: "11.25px",
        }}
      >
        <List sx={{ p: 0 }}>
          <ListItem
            sx={{
              width: "307px",
              height: "15px",
              p: 0,
              marginTop: "10.95px",
              marginLeft: "20px",
            }}
          >
            <ListItemIcon sx={{ minWidth: "12px" }}>
              <FiberManualRecordIcon sx={{ fontSize: "4px", color: "black" }} />
            </ListItemIcon>
            <ListItemText>
              <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>
                Speaking Activity: Role-Play
              </Typography>
            </ListItemText>
          </ListItem>
        </List>
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 400,
            marginLeft: "16px",
            marginTop: "27px",
            width: "322px",
            height: "32.91px",
          }}
        >
          Role-play: Read and practice the following conversations
        </Typography>
        <List
          sx={{
            width: "325px",
            height: "378px",
            p: 0,
            marginLeft: "16px",
            marginTop: "15.09px",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <ListItem
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "start",
              width: "100%",
              p: 0,
              gap: "2px",
            }}
          >
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>
                {`a)`}
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 400 }}>
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#61A8E8",
                  }}
                >
                  Person A:
                </b>{" "}
                Hi, I'm Anna. Nice to meet you!
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#FA9B36",
                  }}
                >
                  Person B:
                </b>{" "}
                Hello, Anna. I'm Tom. Nice to meet you <br /> too. Where are you
                from?
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 400 }}>
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#61A8E8",
                  }}
                >
                  Anna:
                </b>{" "}
                I'm from Spain. And you, Tom?
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 400 }}>
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#FA9B36",
                  }}
                >
                  Tom:
                </b>{" "}
                I'm from Canada.
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "start",
              width: "100%",
              p: 0,
              gap: "2px",
            }}
          >
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>
                {`b)`}
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#61A8E8",
                  }}
                >
                  Person A:
                </b>{" "}
                Hello, my name is Sarah. What's your name?
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#FA9B36",
                  }}
                >
                  Person B:
                </b>{" "}
                Hi, Sarah! I'm Mike. It's great to meet you. <br />
                Where do you come from?
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 400 }}>
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#61A8E8",
                  }}
                >
                  Sarah:
                </b>{" "}
                I come from the UK. How about you?
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 400 }}>
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#FA9B36",
                  }}
                >
                  Mike:
                </b>{" "}
                I'm from Australia.
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "start",
              width: "100%",
              p: 0,
              gap: "2px",
            }}
          >
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>
                {`c)`}
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#61A8E8",
                  }}
                >
                  Person A:
                </b>{" "}
                Good morning! I'm Alex. What's your name?
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#FA9B36",
                  }}
                >
                  Person B:
                </b>{" "}
                Good morning, Alex. I'm Linda. Are you <br />
                from around here?
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 400 }}>
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#61A8E8",
                  }}
                >
                  Alex:
                </b>{" "}
                No, I'm from the United States. And you, Linda?
              </Typography>
            </ListItemText>
            <ListItemText sx={{ m: 0 }}>
              <Typography sx={{ fontSize: "12px", fontWeight: 400 }}>
                <b
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#FA9B36",
                  }}
                >
                  Linda:
                </b>{" "}
                I'm from Japan.
              </Typography>
            </ListItemText>
          </ListItem>
        </List>
        <img
          style={{
            position: "absolute",
            top: "10.95px",
            left: "395.38px",
            width: "156.46px",
            height: "156.46px",
            zIndex: 3,
          }}
          src={imagen1}
          alt=""
        />
        <img
          style={{
            position: "absolute",
            top: "118.48px",
            left: "373.56px",
            width: "200.1px",
            height: "200.1px",
            zIndex: 2,
          }}
          src={imagen2}
          alt=""
        />
        <img
          style={{
            position: "absolute",
            top: "256.95px",
            left: "354.9px",
            width: "237.42px",
            height: "237.42px",
          }}
          src={imagen3}
          alt=""
        />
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>9</Typography>
      </Box>
    </Stack>
  );
};

export default Page85;
