import React from "react";
import { Box, Stack } from "@mui/material";
import ModalExercises from "../../../ModalExercises/ModalExercises";

export default function Page95() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">9.- Common Adverbs of Frequency:</h3>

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
              fontSize: ".7rem",
            }}
          >
            <th
              style={{
                border: "1px solid #8988AA",
                width: "70px",
                padding: "10px",
              }}
            >
              Frecuency Adverb
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
              }}
            >
              Percentage
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
              }}
            >
              Example
            </th>
            <th
              style={{
                border: "1px solid #8988AA",
                padding: "10px",
              }}
            >
              Meaning
            </th>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Always
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              100%
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              “I always wake up early.”
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              Indicates something happens all the time.
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA", padding: "5px" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Usually
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>80%</td>
            <td style={{ border: "1px solid #8988AA" }}>
              “She usually drinks tea in the morning.”
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              Something happens most of the time.
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA", padding: "5px" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Often
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>60%</td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              “They often go to the park.”
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              Indicates regular occurrence, but not all the time.
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Sometimes
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>40%</td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              “We sometimes watch movies on weekends.”
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              Occurs at regular intervals, but less than often.
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Hardly Ever
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>20%</td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              “He hardly ever eats out.”
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              Not happeninf often (Hardly Ever means even less frequent than
              Rarely/seldom).
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              Never
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>0%</td>
            <td style={{ border: "1px solid #8988AA", padding: "5px" }}>
              “She never arrives late.”
            </td>
            <td
              style={{
                border: "1px solid #8988AA",
                padding: "5px",
              }}
            >
              Indicates something does not happen at all.
            </td>
          </tr>
        </table>

        <p className="bold" style={{ marginBottom: "20px" }}>
          3. Placement in Sentences:{" "}
        </p>
        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}
        >
          <p>• Before the main verb: They usually play soccer.</p>
          <p>• After the verb "to be": He is always happy.</p>
        </Box>

        <Box
          sx={{
            marginTop: "5px",
            width: "100%",
            height: "5px",
            borderBottom: "4px solid #D9E8FF",
          }}
        />

        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px",
            marginTop: "30px",
          }}
        >
          <Box>
            <Box
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                marginBottom: "20px",
              }}
            >
              <ModalExercises />
              <p className="bold">4. Practice Exercises: </p>
            </Box>

            <Box sx={{ marginBottom: "30px" }}>
              <p style={{ marginBottom: "5px" }}>
                Fill in the blanks with an adverb of frequency:
              </p>
              <p>
                <span className="bold">1. </span>I _____________ (often) go to
                bed late.
              </p>
              <p>
                <span className="bold">2. </span>She ____________ (never) skips
                breakfast.
              </p>
              <p>
                <span className="bold">3. </span>They ________ (sometimes) walk
                to school.
              </p>
              <p>
                <span className="bold">4. </span>We ___________ (always) start
                our meetings on time.
              </p>
            </Box>
            <p style={{ marginBottom: "10px" }}>
              Create sentences using adverbs of frequency:
            </p>
            <p className="bold">1. (Use 'rarely')</p>
            <p className="bold">2. (Use 'usually')</p>
          </Box>
          <Box>
            <p className="gradiente">5. Common Mistakes:</p>

            <p style={{ margin: "20px 0" }}>
              • Misplacing the adverb of frequency can change the meaning of the
              sentence or make it grammatically incorrect.
            </p>

            <p
              style={{
                border: "2px solid #FF462D",
                borderRadius: "20px",
                padding: "15px 10px",
                width: "80%",
                display: "inline-block",
                marginBottom: "20px",
              }}
            >
              <span style={{ color: "#FF385C", fontWeight: "bold" }}>
                • Incorrect:{" "}
              </span>
              I wake up always early. (Adverb misplaced)
            </p>

            <p
              style={{
                border: "2px solid #00C938",
                borderRadius: "20px",
                padding: "20px 10px",
                width: "80%",
                display: "inline-block",
                marginBottom: "20px",
              }}
            >
              <span style={{ color: "#00C938", fontWeight: "bold" }}>
                • Correct:{" "}
              </span>
              I always wake up early.
            </p>
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">29</p>
      </Box>
    </Stack>
  );
}
