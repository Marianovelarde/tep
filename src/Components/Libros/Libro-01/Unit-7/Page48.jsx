import {
  Box,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page48_1.png";
import imagen2 from "../../../../assets/imgBookPages/page48_2.png";

const Page48 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "260px",
          minHeight: "41px",
          bgcolor: "#D9E8FF",
          borderRadius: "20px",
          display: "flex",
          alignItems: "center",
          marginLeft: "36px",
          marginTop: "42px",
        }}
      >
        <Typography
          sx={{
            fontSize: "20px",
            fontWeight: 700,
            lineHeight: "24.38px",
            marginLeft: "32px",
            height: "24px",
            color: "#164773",
          }}
        >
          7.- Grammar Plus
        </Typography>
      </Box>

      <List
        sx={{
          width: "227.12px",
          height: "280px",
          border: "1px solid #8988AA",
          borderCollapse: "collapse",
          p: 0,
          marginLeft: "211px",
          marginTop: "22px",
          borderRadius: "4px",
        }}
      >
        <ListItem sx={{ width: "100%", height: "40px", p: 0 }}>
          <ListItemText
            sx={{
              width: "127.11px",
              height: "100%",
              bgcolor: "#164773",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 700,
                lineHeight: "18px",
                color: "#FFFFFF",
                marginLeft: "14px",
              }}
            >
              Adjectives
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "100px",
              height: "100%",
              bgcolor: "#164773",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 700,
                lineHeight: "18px",
                color: "#FFFFFF",
                marginLeft: "10px",
              }}
            >
              Pronouns
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{
            width: "100%",
            height: "40px",
            p: 0,
            borderBottom: "1px solid #8988AA",
          }}
        >
          <ListItemText
            sx={{
              width: "127.11px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "14px",
              }}
            >
              my
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "100px",
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "10px",
              }}
            >
              mine
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{
            width: "100%",
            height: "40px",
            p: 0,
            borderBottom: "1px solid #8988AA",
          }}
        >
          <ListItemText
            sx={{
              width: "127.11px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "14px",
              }}
            >
              your
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "100px",
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "10px",
              }}
            >
              yours
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{
            width: "100%",
            height: "40px",
            p: 0,
            borderBottom: "1px solid #8988AA",
          }}
        >
          <ListItemText
            sx={{
              width: "127.11px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "14px",
              }}
            >
              his
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "100px",
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "10px",
              }}
            >
              his
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{
            width: "100%",
            height: "40px",
            p: 0,
            borderBottom: "1px solid #8988AA",
          }}
        >
          <ListItemText
            sx={{
              width: "127.11px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "14px",
              }}
            >
              her
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "100px",
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "10px",
              }}
            >
              hers
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem
          sx={{
            width: "100%",
            height: "40px",
            p: 0,
            borderBottom: "1px solid #8988AA",
          }}
        >
          <ListItemText
            sx={{
              width: "127.11px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "14px",
              }}
            >
              our
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "100px",
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "10px",
              }}
            >
              ours
            </Typography>
          </ListItemText>
        </ListItem>
        <ListItem sx={{ width: "100%", height: "40px", p: 0 }}>
          <ListItemText
            sx={{
              width: "127.11px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #8988AA",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "14px",
              }}
            >
              their
            </Typography>
          </ListItemText>
          <ListItemText
            sx={{
              width: "100px",
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "14.63px",
                marginLeft: "10px",
              }}
            >
              theirs
            </Typography>
          </ListItemText>
        </ListItem>
      </List>

      <Box
        sx={{
          width: "545px",
          height: "146px",
          borderRadius: "27px",
          marginLeft: "50px",
          marginTop: "28px",
          bgcolor: "#CBCBD9",
          display: "flex",
        }}
      >
        <Box
          sx={{
            width: "161px",
            height: "90px",
            marginTop: "30px",
            marginLeft: "40px",
          }}
        >
          <Typography
            sx={{ fontSize: "12px", fontWeight: 600, lineHeight: "14.63px" }}
          >
            Example:
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            These are his shoes
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            These shoes are his
            <br />
            <br />
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            This is our computer
          </Typography>
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
          >
            This computer is ours
          </Typography>
        </Box>
        <img
          style={{
            width: "126.38px",
            height: "78.98px",
            marginTop: "30px",
            marginLeft: "31px",
          }}
          src={imagen1}
          alt=""
        />
        <img
          style={{
            width: "126.38px",
            height: "78.98px",
            marginTop: "30px",
            marginLeft: "21.24px",
          }}
          src={imagen2}
          alt=""
        />
      </Box>

      <Typography
        sx={{
          height: "15px",
          marginTop: "18px",
          marginLeft: "55.46px",
          fontSize: "12px",
          fontWeight: 600,
          lineHeight: "14.63px",
        }}
      >
        Possessives with Names:
      </Typography>

      <Box
        sx={{
          width: "541px",
          border: "2px solid #8988AA",
          marginLeft: "50px",
          marginTop: "9px",
        }}
      ></Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "3px",
          marginLeft: "55.46px",
          marginTop: "17.9px",
        }}
      >
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          - Chris's sunglasses. s = /z/
        </Typography>
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          - Emma's dress. s = /s/
        </Typography>
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          - The twins' shoes. s = /ɪz/
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "3px",
          marginLeft: "55.46px",
          marginTop: "28.73px",
        }}
      >
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          Whose sunglasses are these? They're Chris's.
        </Typography>
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          Whose dress is this? It's Emma's.
        </Typography>
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          Whose shoes are these? They're the twins'.
        </Typography>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>75</Typography>
      </Box>
    </Stack>
  );
};

export default Page48;
