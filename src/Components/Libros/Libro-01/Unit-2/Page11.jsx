import { Stack, Box } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/ImgLibro1/Unit-2/ImgLibrosPage11.png";
import imagen2 from "../../../../assets/ImgLibro1/Unit-2/ImgGiftPage11.png";

export default function Page11() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <Box
          sx={{
            background: "linear-gradient(to left ,#FFFFFF, #E8E8EA, #AEAEC1)",
            padding: "10px 20px",
            marginTop: "20px",
          }}
        >
          <p
            style={{
              fontSize: "1.1rem",
              fontWeight: 700,
              marginBottom: "10px",
            }}
          >
            Overview:
          </p>
          <p style={{}}>
            Personal pronouns and possessive adjectives are fundamental
            components in English grammar, used to indicate ownership and to
            replace nouns to avoid repetition.
          </p>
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
                width: "70px",
                padding: "10px",
              }}
            >
              Category
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
              }}
            >
              Pronouns/ Adjectives
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
              }}
            >
              Usage
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
              }}
            >
              Example
            </th>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Subject Pronouns
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              I, you,he, she, it, we, they
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Used as the subject of a verb
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              She is my sister
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA", padding: "5px" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Object Pronouns
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              me, you, him, her, it, us, them
            </td>
            <td style={{ border: "1px solid #8988AA" }}>
              Used as the onject of a verb or preposition
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              The teacher called me
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA", padding: "5px" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Possessive Adjectives
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              my, your, his, her, its, our, their
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Used with a noun to show ownership or relationship
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              This is her book
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Usage Rules
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}></td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Personal pronouns avoid repeating the noun
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              John is late because he missed the bus
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}></td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}></td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Possessive adjectives modify a noun by showing ownership or
              relation
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              This is my coat
            </td>
          </tr>
        </table>

        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px",
            marginTop: "30px",
          }}
        >
          <Box>
            <p className="gradiente">Common Mistakes:</p>
            <p style={{ margin: "10px 0" }}>
              • Confusing personal pronouns with possessive adjectives.
            </p>
            <p
              style={{
                border: "2px solid #FF462D",
                borderRadius: "50px",
                padding: "10px",
                width: "80%",
                display: "inline-block",
                marginBottom: "20px",
              }}
            >
              <span style={{ color: "#FF385C", fontWeight: "bold" }}>
                Incorrect:{" "}
              </span>
              This is him book.
            </p>
            <p
              style={{
                border: "2px solid #00C938",
                borderRadius: "50px",
                padding: "10px",
                width: "80%",
                display: "inline-block",
                marginBottom: "20px",
              }}
            >
              <span style={{ color: "#00C938", fontWeight: "bold" }}>
                Correct:{" "}
              </span>
              This is his book.
            </p>
            <p style={{ marginBottom: "20px" }}>
              • Using a subject pronoun instead of an object pronoun.
            </p>
            <p
              style={{
                border: "2px solid #FF462D",
                borderRadius: "50px",
                padding: "10px",
                width: "80%",
                display: "inline-block",
                marginBottom: "20px",
              }}
            >
              <span style={{ color: "#FF385C", fontWeight: "bold" }}>
                Incorrect:{" "}
              </span>
              The gift is for I.
            </p>
          </Box>
          <Box>
            <img
              src={imagen1}
              alt=""
              style={{
                weight: "100%",
                marginBottom: "30px",
                objectFit: "cover",
              }}
            />
            <img
              src={imagen2}
              alt=""
              style={{ weight: "100%", objectFit: "cover" }}
            />
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">14</p>
      </Box>
    </Stack>
  );
}
