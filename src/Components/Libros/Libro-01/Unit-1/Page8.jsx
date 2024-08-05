import {
  Stack,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
} from "@mui/material";
import React from "react";
import imagen from "../../../../assets/ImgLibro1/Unit1/ImgFocopg8.svg";

export default function Page8() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">2. WH Questions with the Verb "Be"</h3>

        <p>
          When using WH questions with the verb "be," the structure usually
          involves placing the verb "be" right after the WH word, followed by
          the subject. The main WH words are Who, What, Where, When, Why, and
          How.
        </p>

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
                width: "70px",
                padding: "10px",
              }}
            >
              WH Word
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
                width: "70px",
              }}
            >
              Verb “Be”
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
                width: "70px",
              }}
            >
              Subject
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
                width: "100px",
              }}
            >
              Function
            </th>
            <th style={{ border: "1px solid #8988AA" }}>Examples</th>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}>Who</td>
            <td style={{ border: "1px solid #8988AA" }}>is</td>
            <td style={{ border: "1px solid #8988AA" }}>she</td>
            <td
              style={{
                border: "1px solid #8988AA",
                fontSize: ".7rem",
              }}
            >
              Asking about a person
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “Who is she?”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}></td>
            <td style={{ border: "1px solid #8988AA" }}>are</td>
            <td style={{ border: "1px solid #8988AA" }}>Your friends</td>
            <td
              style={{
                border: "1px solid #8988AA",

                fontSize: ".7rem",
              }}
            >
              Asking about people
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “Who are your friends?”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}>What</td>
            <td style={{ border: "1px solid #8988AA" }}>is</td>
            <td style={{ border: "1px solid #8988AA" }}>this</td>
            <td
              style={{
                border: "1px solid #8988AA",

                fontSize: ".7rem",
              }}
            >
              Asking about identify or description
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “What is this?”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}></td>
            <td style={{ border: "1px solid #8988AA" }}>are</td>
            <td style={{ border: "1px solid #8988AA" }}>those</td>
            <td
              style={{
                border: "1px solid #8988AA",

                fontSize: ".7rem",
              }}
            >
              Asking about identity or description
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “What are those?”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}>Where</td>
            <td style={{ border: "1px solid #8988AA" }}>is</td>
            <td style={{ border: "1px solid #8988AA" }}>the library</td>
            <td
              style={{
                border: "1px solid #8988AA",

                fontSize: ".7rem",
              }}
            >
              Asking about location or place
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “Where is the library?”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}></td>
            <td style={{ border: "1px solid #8988AA" }}>are</td>
            <td style={{ border: "1px solid #8988AA" }}>my keys</td>
            <td
              style={{
                border: "1px solid #8988AA",

                fontSize: ".7rem",
              }}
            >
              Asking about locaion or place
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “where are my keys?”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}>When</td>
            <td style={{ border: "1px solid #8988AA" }}>is</td>
            <td style={{ border: "1px solid #8988AA" }}>the meeting</td>
            <td
              style={{
                border: "1px solid #8988AA",

                fontSize: ".7rem",
              }}
            >
              Asking about time (less common with “be”)
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “When is the meeting?”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}>Why</td>
            <td style={{ border: "1px solid #8988AA" }}>are</td>
            <td style={{ border: "1px solid #8988AA" }}>you</td>
            <td
              style={{
                border: "1px solid #8988AA",
                fontSize: ".7rem",
              }}
            >
              Asking about a reason (used with “be” for especific contexts)
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “Why are you sad?”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}>How</td>
            <td style={{ border: "1px solid #8988AA" }}>is</td>
            <td style={{ border: "1px solid #8988AA" }}>the weather</td>
            <td
              style={{
                border: "1px solid #8988AA",

                fontSize: ".7rem",
              }}
            >
              Asking about the condition or state
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “How is the weather?”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA" }}></td>
            <td style={{ border: "1px solid #8988AA" }}>are</td>
            <td style={{ border: "1px solid #8988AA" }}>you</td>
            <td
              style={{
                border: "1px solid #8988AA",

                fontSize: ".7rem",
              }}
            >
              Asking about the condition or state
            </td>
            <td style={{ border: "1px solid #8988AA", textAlign: "right" }}>
              “How are you?”
            </td>
          </tr>
        </table>

        <Box
          style={{
            backgroundColor: "#D9E8FF",
            padding: "15px 30px",
            borderRadius: "30px",
            position: "relative",
          }}
        >
          <img
            src={imagen}
            alt=""
            style={{ position: "absolute", left: 200, top: -10 }}
          />
          <p
            style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "5px" }}
          >
            Total Tips: Questions
          </p>
          <p style={{ marginBottom: "2px" }}>
            • The verb "be" changes form (am, is, are) depending on the subject
            and tense.
          </p>
          <p style={{ marginBottom: "2px" }}>
            • In these questions, the subject comes after the verb "be."
          </p>
          <p>
            • They are used to ask about personal details, locations,
            conditions, reasons, etc. • Remember to use a question mark at the
            end of each question.
          </p>
        </Box>

        <h3 className="blueTitleWBG">3. Speaking Practice:</h3>

        <p style={{ fontWeight: "bold", marginLeft: "50px" }}>
          • use wh questions with be to get to know your
          <br />
          teacher
        </p>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">10</p>
      </Box>
    </Stack>
  );
}
