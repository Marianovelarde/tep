import { Box, List, ListItem, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page15_1.png";
import imagen2 from "../../../../assets/imgBookPages/page15_2.png";

import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";

export default function Page15() {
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
      <Box>
        <img
          src={imagen1}
          alt=""
          style={{ width: "100%", height: "350px", objectFit: "cover" }}
        />
      </Box>

      <Box sx={{ width: "90%", margin: "15px auto 0 auto" }}>
        <Box sx={{ display: "flex", gap: "15px", alignItems: "center" }}>
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <Typography sx={{ display: "inline-block" }}>
            Choose true and false
          </Typography>
        </Box>
        <Box
          sx={{
            marginTop: "15px",
            fontSize: ".9rem",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            fontFamily: "sans-serif",
            gap: "60px",
          }}
        >
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              padding: "0",
            }}
          >
            <li>
              <span style={{ fontWeight: "bold" }}> 1. True or False: </span>
              The colorful coffee table is in front of the sofa.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}> 2. True or False: </span>
              The large bookshelf is next to the fireplace.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>3. True or False: </span>
              The multicolored rug is under the coffee table.
            </li>
          </ul>
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              padding: "0",
            }}
          >
            <li>
              <span style={{ fontWeight: "bold" }}>4. True or False: </span>The
              vibrant sofa is across from the fireplace.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>5. True or False: </span>The
              fireplace is to the left of the bookshelf.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>6. True or False: T</span>he
              room is illuminated by sunlight coming from behind the sofa.
            </li>
          </ul>
        </Box>
      </Box>

      <Box
        sx={{
          width: "90%",
          margin: "15px auto 0 auto",
          fontSize: ".9rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          fontFamily: "sans-serif",
          gap: "60px",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Typography
            style={{
              fontSize: "1.1rem",
              fontWeight: "bold",
              color: "#164773",
              backgroundColor: "#D9E8FF",
              borderRadius: "20px",
              textAlign: "center",
              padding: "10px",
            }}
          >
            SPEAKING EXERCISE:
          </Typography>

          <Typography
            style={{
              fontSize: ".8rem",
              fontWeight: "500",
              backgroundColor: "#FFDA7B",
              borderRadius: "20px",
              textAlign: "center",
              padding: "20px",
              position: "relative",
            }}
          >
            • In pairs describe the photo. Use the prepositions of place
            <span
              style={{
                content: "''",
                position: "absolute",
                top: "50%",
                right: "-10px",
                transform: "translateY(-50%)",
                width: "0",
                height: "0",
                borderTop: "10px solid transparent",
                borderBottom: "10px solid transparent",
                borderLeft: "10px solid #FFDA7B",
              }}
            />
          </Typography>
        </Box>
        <img
          src={imagen2}
          alt=""
          style={{ width: "260px", height: "200px", objectFit: "cover" }}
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>21</Typography>
      </Box>
    </Stack>
  );
}
