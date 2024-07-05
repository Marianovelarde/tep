import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page111_1.png";
import imagen2 from "../../../../assets/imgBookPages/page111_2.png";

export default function Page112() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
        fontSize: ".8rem",
      }}
    >
      <Box className="bookContainer">
        <h3
          style={{
            color: "#164773",
            textAlign: "center",
            fontSize: "1.1rem",
            marginTop: "30px",
          }}
        >
          REAL-LIFE ENGLISH
        </h3>
        <h3 className="blueTitleWBG">
          1.- Speaking Activity: Discussing Photos
        </h3>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              1. Start with the Big Picture:
            </p>
            <p>
              • Begin by describing what the photo is generally about. For
              example, "This is a photo of a park," or "The photo shows a family
              in their home."
            </p>
          </Box>

          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              2. Identify Key Elements:
            </p>
            <p>
              • Mention the main objects, people, or activities in the photo.
              Use basic nouns and verbs, like "man," "woman," "dog," "eating,"
              "playing."
            </p>
          </Box>

          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              3. Describe the Location:
            </p>
            <p>
              • Talk about where the scene is set. Use simple location words
              like "in the park," "at the beach," "on the street."
            </p>
          </Box>

          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              4. Use Present Simple and Continuous Tenses:
            </p>
            <p>
              • For actions, use the present continuous tense (e.g., "The man is
              walking"). For static descriptions, use the present simple tense
              (e.g., "There is a tree").
            </p>
          </Box>

          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              5. Talk About Colors and Sizes:
            </p>
            <p>
              • Use basic adjectives to describe colors and sizes, like "big,"
              "small," "red," "blue."
            </p>
          </Box>

          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              6. Mention People’s Appearance and Actions:
            </p>
            <p>
              • Describe what the people in the photo are doing using simple
              verbs. Also, you can mention basic details about their appearance
              like "The girl has long hair" or "A man is wearing a hat."
            </p>
          </Box>

          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              7. Discuss the Weather or Time of Day (if relevant):
            </p>
            <p>
              • If it's clear from the photo, mention the weather or time of
              day, like "It is sunny" or "It looks like evening."
            </p>
          </Box>

          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              8. Express Feelings or Reactions (if appropriate):
            </p>
            <p>
              • Beginners can use simple expressions to convey feelings about
              the photo, such as "The family looks happy" or "The place seems
              quiet."
            </p>
          </Box>

          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              9. Keep Sentences Short:
            </p>
            <p>
              • Use simple, short sentences to make your description easy to
              understand.
            </p>
          </Box>

          <Box>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
              10. Practice Basic Vocabulary:
            </p>
            <p>
              • Stick to words and phrases that you are familiar with. This will
              make your description more accurate and confident
            </p>
          </Box>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>48</Typography>
      </Box>
    </Stack>
  );
}
