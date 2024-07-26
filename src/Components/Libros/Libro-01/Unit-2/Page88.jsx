import React from "react";
import { Stack, Box, Modal } from "@mui/material";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import imagen1 from "../../../../assets/ImgLibro1/Unit-2/ImgAula.png";
import IconBrain from "../../../../assets/ImgLibro1/Unit-2/IconBrain.svg";

export default function Page88() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">7. Writing exercise:</h3>

        <Box style={{ display: "grid", gridTemplateColumns: "3fr 2fr" }}>
          <Box style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <ModalExercises />
            <p>
              Look around the classroom and write down five objects you see.
            </p>
          </Box>
          <img
            src={imagen1}
            alt="aula"
            style={{ width: "100%", objectFit: "cover" }}
          />
        </Box>

        <h3 className="blueTitleWBG">8. Grammar: Singular and Plural nouns</h3>

        <Box
          style={{
            backgroundColor: "#FFDA7B",
            padding: "20px",
            borderRadius: "10px",
            position: "relative",
            margin: "40px 0 40px 0",
          }}
        >
          <img
            src={IconBrain}
            alt=""
            style={{ position: "absolute", left: 115, top: 7 }}
          />
          <p
            style={{
              fontSize: "1rem",
              fontWeight: "bold",
              marginBottom: "10px",
              marginLeft: "10px",
            }}
          >
            Total tips:
          </p>
          <p>keep in mind that only nouns can change from singular to plural</p>
        </Box>

        <table
          style={{
            borderCollapse: "collapse",
            width: "100%",
            fontSize: ".8rem",
            fontWeight: "500",
            margin: "15px 0",
          }}
        >
          <tr
            style={{
              backgroundColor: "#164773",
              color: "white",
              border: "1px solid #8988AA",
            }}
          >
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
              }}
            >
              Plural Type
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
              }}
            >
              Rule
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
              }}
            >
              Examples
            </th>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Regular Plurals
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Add “s”
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Book → books, car → cars
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}></td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Add “es” for sibilant sounds (-s, -ss, -sh, -ch, -x, -z)
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Box → boxes, bush → bushes
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}></td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Change ‘y’ to ‘ies’ (consonant before ‘y’)
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Baby → babies, city → cities
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Irregular Plurals
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Change vowel sound
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              man → men, foot → feet
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}></td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Change entire word/keep the same
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              child → children, sheep → sheep
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}></td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Add ‘ en’
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              ox → oxen
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}></td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Follow rules of original languages
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              cactus → cacti, criterion → criteria
            </td>
          </tr>
        </table>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">17</p>
      </Box>
    </Stack>
  );
}
