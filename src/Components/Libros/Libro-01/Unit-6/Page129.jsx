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
              <p style={{ marginLeft: "38px" }}>
                <span className="bold">1. </span>I ___ (sometimes) play football
                after school.
              </p>
              <p style={{ marginLeft: "38px" }}>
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
                <p style={{ marginLeft: "38px" }}>
                  <span className="bold">1. </span>(Use 'usually')
                </p>
                <p style={{ marginLeft: "38px" }}>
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
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              position: "relative",
            }}
          >
            <svg
              style={{ position: "absolute", top: -6, right: 40 }}
              width="42"
              height="43"
              viewBox="0 0 42 43"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M32.4541 7.34899C32.0378 7.59877 31.1012 8.49383 30.3935 9.32643C29.4568 10.4088 28.9989 10.8043 28.7491 10.7002C22.5878 8.11917 15.9062 9.4097 12.2427 11.7826L11.6807 12.1573L10.2236 10.7002C8.26698 8.76444 3.72924 7.95264 7.99635 12.4071L9.68239 14.1556C9.53669 14.6551 3.10483 23.8554 9.49508 31.6819L10.4526 32.8684L9.49508 34.2213C7.66335 36.8441 9.72402 37.6766 12.0761 35.2413L12.7631 34.5336L13.7205 35.0331C21.3805 38.9255 30.0188 34.2422 30.0397 34.2213L30.8723 35.1372C32.2877 36.7191 33.7655 37.2395 34.9936 36.5734C36.5131 35.7617 33.037 33.4096 32.7248 33.0973L31.8089 32.2023L32.1836 31.6403C36.867 24.4799 36.9502 17.0072 32.3501 12.9066L31.6008 12.2405C32.0171 11.6994 32.475 11.0749 33.932 9.43051C35.847 7.26573 34.8895 5.8503 32.4541 7.34899ZM27.3337 12.7818C27.2712 12.9067 20.756 20.4209 20.6103 20.4001C20.4022 20.3793 14.0952 14.6759 13.8663 14.3013C13.6581 13.9474 14.116 13.427 14.907 12.8858C21.1724 8.72281 27.7708 12.074 27.3337 12.7818ZM30.3726 14.9674C32.6415 18.1729 32.8704 23.7513 30.893 27.6437C29.6649 30.0375 29.8107 29.9959 28.2704 28.3723C27.5418 27.6021 22.6294 22.5232 22.6294 22.5232C22.6294 22.5232 27.5418 16.8615 28.2911 15.9873C29.8731 14.1555 29.8106 14.1764 30.3726 14.9674ZM14.7405 18.8182C17.5506 21.316 18.0709 21.9196 18.7578 22.6273L15.5731 26.4989C11.868 30.995 12.2635 30.7452 11.4725 29.1008C9.84893 25.7496 9.84895 21.5033 11.4934 17.6525C12.0554 16.3619 11.9097 16.3203 14.7405 18.8182ZM27.9581 32.2855C27.9373 32.2855 21.0683 37.9473 14.8862 33.0141L14.2826 32.5353L20.9226 24.7296C26.0223 30.1416 26.0431 30.1832 27.9581 32.2855Z"
                fill="#FF462D"
              />
            </svg>

            <p className="gradiente" style={{ width: "150px" }}>
              5. Common Mistakes:
            </p>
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
