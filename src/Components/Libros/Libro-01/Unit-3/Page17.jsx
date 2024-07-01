import { Box, List, ListItem, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page17_1.png";
import imagen2 from "../../../../assets/imgBookPages/page17_2.png";
import imagen3 from "../../../../assets/imgBookPages/page17_3.png";
import imagen4 from "../../../../assets/imgBookPages/page17_4.png";
import imagen5 from "../../../../assets/imgBookPages/page17_5.png";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";

export default function Page17() {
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
        component="div"
        sx={{
          minHeight: "41px",
          width: "90%",
          margin: "35px auto 0 auto",
        }}
      >
        <Typography
          sx={{
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            fontWeight: "700",
            fontSize: "1.1rem",
            color: "#164773",
            width: "330px",
            padding: "10px 30px",
            textAlign: "center",
          }}
        >
          3.- READING: MEALS OF THE DAY
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
          width: "90%",
          margin: "30px auto 0 auto",
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                fontSize: ".8rem",
                backgroundColor: "#0192BB",
                fontSize: ".7rem",
                fontWeight: "bold",
                color: "white",
                display: "flex",
                alignItems: "center",
                paddingY: "13px",
                justifyContent: "center",
                width: "90px",
                borderRadius: "10px",
              }}
            >
              BREAKFAST
            </Typography>
            <Typography
              sx={{
                fontSize: ".7rem",
                fontWeight: "bold",
                backgroundColor: "#38AA65",
                color: "white",
                display: "flex",
                alignItems: "center",
                paddingY: "13px",
                justifyContent: "center",
                width: "90px",
                borderRadius: "10px",
              }}
            >
              LUNCH
            </Typography>
            <Typography
              sx={{
                fontSize: ".8rem",
                backgroundColor: "#0192BB",
                fontSize: ".7rem",
                fontWeight: "bold",
                color: "white",
                display: "flex",
                alignItems: "center",
                paddingY: "13px",
                justifyContent: "center",
                width: "90px",
                borderRadius: "10px",
              }}
            >
              DINNER
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              marginY: "15px",
              justifyContent: "space-between",
            }}
          >
            <img
              src={imagen1}
              alt=""
              style={{
                width: "90px",
                height: "240px",
                objectFit: "cover",
                borderRadius: "50px",
              }}
            />
            <img
              src={imagen2}
              alt=""
              style={{
                width: "90px",
                height: "240px",
                objectFit: "cover",
                borderRadius: "50px",
              }}
            />
            <img
              src={imagen3}
              alt=""
              style={{
                width: "90px",
                height: "240px",
                objectFit: "cover",
                borderRadius: "50px",
              }}
            />
          </Box>

          <Typography sx={{ fontSize: ".75rem", fontStyle: "italic" }}>
            Every day, people eat different meals. In the morning, they eat
            breakfast. Breakfast is the first meal. Many people eat eggs or
            cereal for breakfast. In the afternoon, people eat lunch. Lunch is a
            small meal. People often eat sandwiches or salads for lunch. In the
            evening, people eat dinner. Dinner is a big meal. For dinner, people
            eat chicken, vegetables, or pasta. Meals are important for energy
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <img
              src={imagen4}
              alt=""
              style={{
                marginTop: "15px",
                width: "190px",
                height: "190px",
                objectFit: "cover",
                borderRadius: "100%",
              }}
            />
          </Box>
        </Box>
        <Box>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box sx={{}}>
              <ModalExercises />
            </Box>
            <Typography sx={{ fontSize: ".82rem", fontWeight: "500" }}>
              Read the paragraph about meals of the day and then decide if the
              following statements are true or false:
            </Typography>
          </Box>
          <ul
            style={{
              listStyle: "none",
              fontFamily: "sans-serif",
              fontSize: ".9rem",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              padding: "0",
            }}
          >
            <li>
              <span style={{ fontWeight: "bold" }}>1. </span>People eat
              breakfast in the evening.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>2. </span>Lunch is usually a
              smaller meal than dinner.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>3. </span>Eggs and cereal are
              common breakfast foods.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>4. </span>Dinner is the first
              meal of the day.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>5. </span>People often eat
              sandwiches for lunch
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>6. </span>Chicken is a food
              that people might eat for dinner.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>7. </span>Breakfast is the
              biggest meal of the day.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>8. </span>Vegetables are not
              mentioned as a dinner food.
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>9. </span>Meals do not
              provide energy
            </li>
            <li>
              <span style={{ fontWeight: "bold" }}>10. </span>Pasta is a food
              that can be eaten for dinner.
            </li>
          </ul>
          <img
            src={imagen5}
            alt=""
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
            }}
          />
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>24</Typography>
      </Box>
    </Stack>
  );
}
