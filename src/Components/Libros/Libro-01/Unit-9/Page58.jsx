import { Stack, Box } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/ImgLibro1/Unit-9/ImgAv.png";
import imagen2 from "../../../../assets/ImgLibro1/Unit-9/ImgBus1.png";
import imagen3 from "../../../../assets/ImgLibro1/Unit-9/ImgBus2.png";

export default function Page58() {
  return (
    <Stack className="pageForm">
      <Box sx={{ position: "relative" }}>
        <img
          src={imagen1}
          alt=""
          style={{ width: "100%", height: "300px", objectFit: "cover" }}
        />
        <h3
          className="unit"
          style={{ position: "absolute", top: -30, left: 0 }}
        >
          Unit 9:
        </h3>
        <h3
          className="bigBookTitles"
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            width: "350px",
            textAlign: "center",
            transform: "translateX(-50%)",
          }}
        >
          Exploring the world
        </h3>
      </Box>
      <Box className="bookContainer">
        <Box
          sx={{
            width: "90%",
            margin: "0 auto",
            marginTop: "60px",
            fontSize: "1rem",
            textAlign: "justify",
          }}
        >
          <p>
            Transportation is very important in our lives. It helps us go to
            different places like school, work, or the store. We can walk, ride
            a bike, drive a car, or take a bus or train. It makes life easier
            because we can move faster and go far away. Transportation also
            helps bring food and things we buy to the stores. It is a big part
            of how we live every day.
          </p>
        </Box>
      </Box>
      <Box sx={{ position: "absolute", bottom: 0 }}>
        <Box sx={{ position: "relative" }}>
          <img
            src={imagen2}
            alt=""
            style={{
              objectFit: "cover",
              position: "absolute",
              left: 0,
              bottom: 0,
            }}
          />
          <img
            src={imagen3}
            alt=""
            style={{
              objectFit: "cover",
              position: "absolute",
              left: 200,
              bottom: 0,
              zIndex: "999",
            }}
          />
        </Box>
      </Box>

      <Box className="pageFooter">
        <p
          className="numberPage"
          style={{ position: "relative", zIndex: "9999" }}
        >
          94
        </p>
      </Box>
    </Stack>
  );
}
