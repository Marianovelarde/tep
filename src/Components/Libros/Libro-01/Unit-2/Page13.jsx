import { Box, List, ListItem, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page13_1.png";
import imagen2 from "../../../../assets/imgBookPages/page13_2.png";
import imagen3 from "../../../../assets/imgBookPages/page13_3.png";
import imagen4 from "../../../../assets/imgBookPages/page13_4.png";
import imagen5 from "../../../../assets/imgBookPages/page13_5.png";

export default function Page13() {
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
      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Box
          component="div"
          sx={{
            minHeight: "41px",
            marginY: "35px",
          }}
        >
          <Typography
            sx={{
              borderRadius: "20px",
              bgcolor: "#D9E8FF",
              fontWeight: 700,
              fontSize: "1.1rem",
              color: "#164773",
              padding: "10px 30px",
            }}
          >
            9.- PRONUNCIATION EXERCISE: PLURAL ENDINGS
          </Typography>
        </Box>
      </Box>

      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Typography
          sx={{
            marginBottom: "15px",
            fontSize: ".8rem",
            fontWeight: "500",
          }}
        >
          Practice saying: bags (/s/), beds (/z/), watches (/ɪz/).
        </Typography>
        <Typography
          sx={{ marginBottom: "15px", fontSize: ".8rem", fontWeight: "500" }}
        >
          Now Put the following words where corresponds according to the
          pronunciation
        </Typography>
      </Box>

      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
            marginLeft: "30px",
          }}
        >
          <Box>
            {/* ------------------------------------ Listas */}
            <List
              sx={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "sans-serif",
                fontSize: ".9rem",
              }}
            >
              <ListItem sx={{ fontWeight: "bold", padding: "0px" }}>
                1. /s/ Sound
              </ListItem>
              <ListItem sx={{ padding: "2px 0 2px 0" }}>• Baths</ListItem>
              <ListItem sx={{ padding: "0 0 2px 0" }}>• Lips </ListItem>
              <ListItem sx={{ padding: "0 0 2px 0" }}>• Trees</ListItem>
            </List>

            <List
              sx={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "sans-serif",
                fontSize: ".9rem",
              }}
            >
              <ListItem sx={{ fontWeight: "bold", padding: "0px" }}>
                2. /z/ Sound
              </ListItem>
              <ListItem sx={{ padding: "2px 0 2px 0" }}>• Dogs</ListItem>
              <ListItem sx={{ padding: "0px 0 2px 0" }}>• Days</ListItem>
              <ListItem sx={{ padding: "0px 0 2px 0" }}>• Horses</ListItem>
            </List>

            <List
              sx={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "sans-serif",
                fontSize: ".9rem",
              }}
            >
              <ListItem sx={{ fontWeight: "bold", padding: "0px" }}>
                3. /ɪz/ Sound{" "}
              </ListItem>
              <ListItem sx={{ padding: "2px 0 2px 0" }}>• Peaches</ListItem>
              <ListItem sx={{ padding: "0px 0 2px 0" }}>• Matches</ListItem>
              <ListItem sx={{ padding: "0px 0 2px 0" }}>• Buses</ListItem>
            </List>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
            }}
          >
            <img
              src={imagen1}
              alt=""
              style={{ width: "180px", height: "120px", objectFit: "cover" }}
            />
            <img
              src={imagen2}
              alt=""
              style={{ width: "180px", height: "120px", objectFit: "cover" }}
            />
            <img
              src={imagen3}
              alt=""
              style={{ width: "180px", height: "120px", objectFit: "cover" }}
            />
            <img
              src={imagen4}
              alt=""
              style={{ width: "180px", height: "120px", objectFit: "cover" }}
            />
          </Box>
        </Box>
      </Box>

      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Box
          component="div"
          sx={{
            minHeight: "41px",
            marginY: "35px",
          }}
        >
          <Typography
            sx={{
              borderRadius: "20px",
              bgcolor: "#D9E8FF",
              fontWeight: 700,
              fontSize: "1.1rem",
              color: "#164773",
              padding: "10px 30px",
            }}
          >
            10. SPEAKING EXERCISE:
          </Typography>
        </Box>
      </Box>

      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Typography sx={{ fontSize: ".8rem", fontWeight: "500" }}>
          In pairs, discuss three items you cannot live without and why. Folllow
          the example given
        </Typography>
      </Box>

      <Box
        sx={{
          width: "90%",
          margin: "0 auto",
          display: "flex",
          gap: "30px",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "#164773",
              transform: "rotate(-10deg)",
              zIndex: -1,
              borderRadius: "20px",
            }}
          />

          <Typography
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              paddingX: "30px",
              paddingY: "10px",
              borderRadius: "20px",
              fontSize: ".8rem",
              fontStyle: "italic",
              backgroundColor: "#CBCBD9",
              fontWeight: "bold",
              height: "100px",
              width: "230px",
              position: "relative",
              zIndex: 1,
            }}
          >
            "I cannot live without my phone because it helps me talk to my
            friends."
          </Typography>
        </div>

        <img
          src={imagen5}
          alt=""
          style={{ width: "220px", height: "170px", objectFit: "cover" }}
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>18</Typography>
      </Box>
    </Stack>
  );
}
