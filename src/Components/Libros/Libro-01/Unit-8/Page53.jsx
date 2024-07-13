import {
  Box,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page53_1.png";

const Page53 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "564px",
          height: "100%",
          paddingTop: "42px",
          margin: "auto",
        }}
      >
        <Box
          sx={{
            width: "260px",
            height: "41px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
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
            4.- Word Power
          </Typography>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            paddingTop: "27px",
          }}
        >
          <Typography
            sx={{ fontSize: "12px", fontWeight: 600, lineHeight: "14.63px" }}
          >
            Time Expressions
          </Typography>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 400,
              lineHeight: "14.63px",
              height: "60px",
            }}
          >
            Time expressions for past activities vary and can indicate an exact
            time (like "yesterday"), a general period in the past (such as "last
            year"), or a duration of time that has ended (like "three weeks
            ago"). Using these expressions correctly not only helps in conveying
            the timing of events accurately but also enhances fluency in
            conversation and writing.
          </Typography>
        </Box>

        <List
          sx={{
            width: "538px",
            height: "440px",
            padding: 0,
            margin: "auto",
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
                width: "120px",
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
                Time Expression
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                Example Usage
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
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
                Notes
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
                width: "120px",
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
                  fontWeight: 700,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                Yesterday
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                Yesterday, I watched <br />a movie
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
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
                Indicates activities that happened
                <br /> the day before today.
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
                width: "120px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, lineHeight: "18px" }}
              ></Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                I finished my homework yesterday
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "18px" }}
              ></Typography>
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
                width: "120px",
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
                  fontWeight: 700,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                Last
                <br />
                [time period]
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                He visited his aunt last weekend.
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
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
                Refers to the most recent occurrence of a weekly or yearly
                event.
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
                width: "120px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, lineHeight: "18px" }}
              ></Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                We had a meeting last <br />
                Monday.
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "18px" }}
              ></Typography>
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
                width: "120px",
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
                  fontWeight: 700,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                Ago
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                She moved to this city two years ago.
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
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
                Used for events that happened
                <br /> a specific amount of time in the past.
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
                width: "120px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, lineHeight: "18px" }}
              ></Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                I bought these shoes a <br />
                month ago.
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "18px" }}
              ></Typography>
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
                width: "120px",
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
                  fontWeight: 700,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                In
                <br />
                [year]
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                They graduated in 2015.
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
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
                Specifies the year when an
                <br /> event occurred.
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
                width: "120px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, lineHeight: "18px" }}
              ></Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                In 2000, my parents got married.
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "18px" }}
              ></Typography>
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
                width: "120px",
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
                  fontWeight: 700,
                  lineHeight: "18px",
                  fontFamily: "Inter",
                }}
              >
                On
                <br />
                [day of the week]
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                I met her on Thursday
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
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
                Indicates something that happened on a specific day of the week.
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem sx={{ width: "100%", height: "40px", padding: 0 }}>
            <ListItemText
              sx={{
                width: "120px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                borderRight: "1px solid #8988AA",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 700, lineHeight: "18px" }}
              ></Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "190px",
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
                On Saturday, we went <br />
                hiking.
              </Typography>
            </ListItemText>
            <ListItemText
              sx={{
                width: "228px",
                height: "100%",
                padding: "0px 0px 0px 7px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "18px" }}
              ></Typography>
            </ListItemText>
          </ListItem>
        </List>
      </Box>

      <img
        style={{
          width: "122px",
          height: "123px",
          position: "absolute",
          bottom: "28px",
          left: "254px",
        }}
        src={imagen1}
        alt=""
      />
      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>86</Typography>
      </Box>
    </Stack>
  );
};

export default Page53;
