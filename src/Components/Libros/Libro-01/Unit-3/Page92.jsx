import { Box, Stack } from "@mui/material";
import React from "react";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import imagen1 from "../../../../assets/ImgLibro1/Unit-3/ImgFridge.png";
import imagen2 from "../../../../assets/ImgLibro1/Unit-3/ImgCouple.png";

export default function Page92() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWithoutBG" style={{ textAlign: "center" }}>
          Food in the Fridge
        </h3>

        <h3 className="blueTitleWBG" style={{ marginTop: "-10px" }}>
          1.- Vocabulary Exercise: Match Food with Quantities
        </h3>

        <Box sx={{ display: "flex", gap: "10px" }}>
          <ModalExercises />
          <p
            style={{ marginBottom: "30px", fontWeight: "bold", width: "400px" }}
          >
            Look at the following picture. What do you see in the fridge? Check
            the correct answers:
          </p>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <Box
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "80%",
                margin: "0 auto",
              }}
            >
              <p>
                <span className="bold">1. </span>Cheese
              </p>
              <span
                style={{
                  border: "1px solid #000",
                  padding: "10px",
                  borderRadius: "5px",
                }}
              ></span>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "80%",
                margin: "0 auto",
              }}
            >
              <p>
                <span className="bold">2. </span>Milk
              </p>
              <span
                style={{
                  border: "1px solid #000",
                  padding: "10px",
                  borderRadius: "5px",
                }}
              ></span>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "80%",
                margin: "0 auto",
              }}
            >
              <p>
                <span className="bold">3. </span>Apples
              </p>
              <span
                style={{
                  border: "1px solid #000",
                  padding: "10px",
                  borderRadius: "5px",
                }}
              ></span>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "80%",
                margin: "0 auto",
              }}
            >
              <p>
                <span className="bold">4. </span>Juice
              </p>
              <span
                style={{
                  border: "1px solid #000",
                  padding: "10px",
                  borderRadius: "5px",
                }}
              ></span>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "80%",
                margin: "0 auto",
              }}
            >
              <p>
                <span className="bold">5. </span>Watermelon
              </p>
              <span
                style={{
                  border: "1px solid #000",
                  padding: "10px",
                  borderRadius: "5px",
                }}
              ></span>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "80%",
                margin: "0 auto",
              }}
            >
              <p>
                <span className="bold">6. </span>Onion
              </p>
              <span
                style={{
                  border: "1px solid #000",
                  padding: "10px",
                  borderRadius: "5px",
                }}
              ></span>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "80%",
                margin: "0 auto",
              }}
            >
              <p>
                <span className="bold">7. </span>Pizza
              </p>
              <span
                style={{
                  border: "1px solid #000",
                  padding: "10px",
                  borderRadius: "5px",
                }}
              ></span>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "80%",
                margin: "0 auto",
              }}
            >
              <p>
                <span className="bold">8. </span>Hamburger
              </p>
              <span
                style={{
                  border: "1px solid #000",
                  padding: "10px",
                  borderRadius: "5px",
                }}
              ></span>
            </Box>
          </Box>
          <Box>
            <img
              src={imagen1}
              alt=""
              style={{ width: "100%", objectFit: "cover", height: "90%" }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: "5px",
            alignItems: "center",
            marginTop: "-10px",
          }}
        >
          <ModalExercises />
          <h3 className="blueTitleWBG" style={{ fontSize: "1rem" }}>
            2.- Speaking: What do you have for breakfast?
          </h3>
        </Box>

        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
            <p>
              <span style={{ color: "#FEC200", fontWeight: "bold" }}>
                Mia:{" "}
              </span>
              Hello, Tom. Do you eat breakfast?
            </p>
            <p>
              <span style={{ color: "#2EA4FE", fontWeight: "bold" }}>
                Tom:{" "}
              </span>
              Yes, I eat some bread. And you?
            </p>
            <p>
              <span style={{ color: "#FEC200", fontWeight: "bold" }}>
                Mia:{" "}
              </span>
              No, I don't eat any breakfast.
            </p>
            <p>
              <span style={{ color: "#2EA4FE", fontWeight: "bold" }}>
                Tom:{" "}
              </span>
              Do you want some apple? I have one.
            </p>
            <p>
              <span style={{ color: "#FEC200", fontWeight: "bold" }}>
                Mia:{" "}
              </span>
              Yes, please. Thank you!
            </p>
            <p>
              <span style={{ color: "#2EA4FE", fontWeight: "bold" }}>
                Tom:{" "}
              </span>
              Are you hungry for lunch?
            </p>
            <p>
              <span style={{ color: "#FEC200", fontWeight: "bold" }}>
                Mia:{" "}
              </span>
              Yes, I am. Do we have any sandwiches?
            </p>
            <p>
              <span style={{ color: "#2EA4FE", fontWeight: "bold" }}>
                Tom:{" "}
              </span>
              Yes, we have some sandwiches in the kitchen.
            </p>
            <p>
              <span style={{ color: "#FEC200", fontWeight: "bold" }}>
                Mia:{" "}
              </span>
              Good. I like sandwiches.
            </p>
            <p>
              <span style={{ color: "#2EA4FE", fontWeight: "bold" }}>
                Tom:{" "}
              </span>
              What do you eat for dinner?
            </p>
            <p>
              <span style={{ color: "#FEC200", fontWeight: "bold" }}>
                Mia:{" "}
              </span>
              I eat some rice and vegetables. And you?
            </p>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "3px" }}>
            <p>
              <span style={{ color: "#2EA4FE", fontWeight: "bold" }}>
                Tom:{" "}
              </span>
              I eat some chicken and potatoes.
            </p>
            <p>
              <span style={{ color: "#FEC200", fontWeight: "bold" }}>
                Mia:{" "}
              </span>
              That sounds good.
            </p>
            <p>
              <span style={{ color: "#2EA4FE", fontWeight: "bold" }}>
                Tom:{" "}
              </span>
              Yes, I like dinner.
            </p>
            <img
              src={imagen2}
              alt=""
              style={{ width: "100%", height: "180px", objectFit: "cover" }}
            />
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">23</p>
      </Box>
    </Stack>
  );
}
