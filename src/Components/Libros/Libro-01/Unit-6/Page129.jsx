import { Box, Modal, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page128_1.png";

export default function Page129() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">
          11.- Grammar Exercise: Adverbs of Frequency
        </h3>

        <p>
          Adverbs of frequency tell us how often something happens. They are
          commonly used in the present simple tense and are crucial for daily
          conversation at the A1 level.
        </p>

        <p className="bold" style={{ marginTop: "20px" }}>
          2. Common Adverbs of Frequency:
        </p>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            padding: "20px",
            gap: "30px",
            backgroundColor: "#D9E8FF",
            margin: "10px 0 20px 0",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p>
              <span className="bold">• Always </span>(100%): Happens all the
              time.
            </p>
            <p style={{ marginLeft: "10px", fontStyle: "italic" }}>
              <span style={{ fontStyle: "normal" }}>Example: </span>I always
              drink coffee in the morning.
            </p>
            <p>
              <span className="bold">• Usually </span>(80%): Happens most of the
              time.
            </p>
            <p style={{ marginLeft: "10px", fontStyle: "italic" }}>
              <span style={{ fontStyle: "normal" }}>Example: </span>She usually
              walks to school.
            </p>
            <p>
              <span className="bold">• Often </span>(60%): Happens regularly
            </p>
            <p style={{ marginLeft: "10px", fontStyle: "italic" }}>
              <span style={{ fontStyle: "normal" }}>Example: </span>He often
              watches TV in the evening.
            </p>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p>
              <span className="bold">• Sometimes </span>(40%): Happens
              occasionally.
            </p>
            <p style={{ marginLeft: "10px", fontStyle: "italic" }}>
              <span style={{ fontStyle: "normal" }}>Example: </span>They
              sometimes eat out.
            </p>
            <p>
              <span className="bold">• Rarely/Seldom </span>(20%): Happens, but
              not often.
            </p>
            <p style={{ marginLeft: "10px", fontStyle: "italic" }}>
              <span style={{ fontStyle: "normal" }}>Example: </span>We rarely go
              to the cinema.
            </p>
            <p>
              <span className="bold">• Never </span>(0%): Does not happen.
            </p>
            <p style={{ marginLeft: "10px", fontStyle: "italic" }}>
              <span style={{ fontStyle: "normal" }}>Example: </span>I never swim
              in the lake.
            </p>
          </Box>
        </Box>

        <Box>
          <p className="bold" style={{ marginTop: "20px" }}>
            3. Placement of Adverbs:
          </p>
          <Box style={{ marginLeft: "20px", marginTop: "10px" }}>
            <p>• Usually before the main verb: She often reads books.</p>
            <p>• After the verb “to be”: He is always happy.</p>
          </Box>
        </Box>

        <Box>
          <p className="bold" style={{ marginTop: "20px" }}>
            4. Practice Exercises:
          </p>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              marginTop: "20px",
              gap: "20px",
            }}
          >
            <Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "20px",
                }}
              >
                <ModalExercises />
                <p className="bold">
                  Fill in the blanks with an adverb of frequency:
                </p>
              </Box>
              <p>
                <span className="bold">1. </span>I ___ (sometimes) play football
                after school.
              </p>
              <p>
                <span className="bold">2. </span>My sister ___ (never) watches
                horror movies.
              </p>
            </Box>

            <Box>
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "20px",
                  }}
                >
                  <ModalExercises />
                  <p className="bold">
                    Make sentences using adverbs of frequency:
                  </p>
                </Box>
                <p>
                  <span className="bold">1. </span>(Use 'usually')
                </p>
                <p>
                  <span className="bold">2. </span>(Use 'sometimes')
                </p>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            marginTop: "20px",
            gap: "30px",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p className="gradiente">5. Common Mistakes:</p>
            <p>
              • Using the wrong adverb of frequency for the intended meaning.
            </p>
            <p>• Incorrect placement of the adverb in the sentence.</p>
          </Box>

          <Box
            sx={{
              backgroundColor: "#D9E8FF",
              borderRadius: "10px",
              padding: "20px 20px",
              fontWeight: "500",
              boxShadow: "6px 8px 0px rgba(79, 138, 277, 1)",
            }}
          >
            <p>
              This grammar focus on adverbs of frequency is tailored for A1
              level learners, providing them with the basic knowledge to talk
              about how often they do activities. The practice exercises help
              reinforce their understanding and usage of these adverbs in
              sentences.
            </p>
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">67</p>
      </Box>
    </Stack>
  );
}
