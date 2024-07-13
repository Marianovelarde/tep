import {
  Box,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page52_1.png";
import imagen2 from "../../../../assets/imgBookPages/page52_2.png";

const Page52 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <List
        sx={{
          width: "555px",
          marginLeft: "22.5px",
          marginTop: "35px",
          border: "1px solid #8988AA",
          padding: 0,
          borderCollapse: "collapse",
        }}
      >
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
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
                lineHeight: "14px",
                color: "#FFFFFF",
                padding: "7px",
                paddingLeft: "7px",
              }}
            >
              -When to Use
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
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
                lineHeight: "14px",
                color: "#FFFFFF",
                paddingLeft: "7px",
              }}
            >
              - To describe a state of being in the past
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              bgcolor: "#164773",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                color: "#FFFFFF",
                paddingLeft: "7px",
              }}
            >
              It was cold yesterday.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              -To talk about locations in the past.
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              He was in New York last month.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              -To describe feelings or conditions
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              I was sad yesterday.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              Negative Form
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              -Add ‘not’ to form the negative
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              I wasn’t ready to leave.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              Questions
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              I wasn’t ready to leave.
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              Was he at the office?
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              Were they successful?
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              More examples
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              -Single events in the past
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              I was at my grandmothe’s house last sunday.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              -Habitual actions in the past
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              We were always busy on Mondays.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              Usage in sentences
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              -Past facts or generalizations
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              -Past facts or generalizations
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              -Affirmative
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              The movie was interesting.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              The children were in bed by 8 PM.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 700, lineHeight: "14px" }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              -Negative
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              The weather wasn’t good last weekend.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 700, lineHeight: "14px" }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 700, lineHeight: "14px" }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              The answers weren’t correct on the test.
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{ padding: 0, height: "34px", borderBottom: "1px solid #8988AA" }}
        >
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              Questions
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              Was the book on the table?
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem sx={{ padding: 0, height: "34px" }}>
          <ListItemText
            sx={{
              width: "126px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "174px",
              height: "100%",
              padding: 0,
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            ></Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "255px",
              height: "100%",
              padding: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                lineHeight: "14px",
                paddingLeft: "7px",
              }}
            >
              Were the keys in your bag?
            </Typography>
          </ListItemText>
        </ListItem>
      </List>

      <img
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "630px",
          height: "312px",
          objectFit: "contain",
          transform: "translate(0px,22px)",
        }}
        src={imagen1}
        alt=""
      />
      <img
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: "327.93px",
          height: "328.33px",
        }}
        src={imagen2}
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>84</Typography>
      </Box>
    </Stack>
  );
};

export default Page52;
