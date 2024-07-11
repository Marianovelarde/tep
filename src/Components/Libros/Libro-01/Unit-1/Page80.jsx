import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page80_1.png";
import imagen2 from "../../../../assets/imgBookPages/page80_2.png";

const page80 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      {/* actividad 1 */}

      {/* titulo: Vocabulary exercises conteiner */}
      <Box
        sx={{
          width: "570px",
          minHeight: "41px",
          bgcolor: "#D9E8FF",
          borderRadius: "20px",
          display: "flex",
          alignItems: "center",
          marginLeft: "33px",
          marginTop: "30px",
        }}
      >
        <Typography
          variant="h6"
          component="h2"
          sx={{
            color: "#164773",
            fontWeight: 700,
            ml: "35px",
            fontSize: "20px",
          }}
        >
          2. Vocabulary Exercise:
        </Typography>
      </Box>

      {/* ejercicio */}
      <Box
        component="article"
        sx={{
          bgcolor: "white",
          display: "flex",
          alignItems: "center",
          marginTop: "23px",
          marginLeft: "33px",
        }}
      >
        {/* Actividad */}
        <Stack
          sx={{
            height: "330px",
            width: "fit",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* match grettings y boton modal */}
          <Stack
            sx={{
              width: "303.7px",
              height: "39px",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 2,
            }}
          >
            <ModalExercises />
            <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>
              Match Greetings with intention
            </Typography>
          </Stack>

          {/* actividad para hacer */}
          <Stack
            sx={{
              width: "100%",
              height: "320px",
              display: "flex",
              flexDirection: "column",
              gap: "31px",
              marginTop: "13px",
            }}
          >
            <Box
              sx={{
                width: "265px",
                height: "33px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  width: "147px",
                  lineHeight: "14.63px",
                  height: "30px",
                }}
              >
                <b style={{ fontWeight: 700, fontSize: "12px" }}>1.</b> Good
                evening
              </Typography>
              <Typography
                sx={{ fontWeight: 700, fontSize: "12px", textAlign: "end" }}
              >
                Morning <br /> Evening
              </Typography>
            </Box>
            <Box
              sx={{
                width: "265px",
                height: "33px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  width: "147px",
                  lineHeight: "14.63px",
                  height: "30px",
                }}
              >
                <b style={{ fontWeight: 700, fontSize: "12px" }}>2.</b> Hello,
                how are
                <br /> you?
              </Typography>
              <Typography
                sx={{ fontWeight: 700, fontSize: "12px", textAlign: "end" }}
              >
                Anytime
                <br />
                Night
              </Typography>
            </Box>
            <Box
              sx={{
                width: "265px",
                height: "33px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  width: "147px",
                  height: "30px",
                  lineHeight: "14.63px",
                }}
              >
                <b style={{ fontWeight: 700, fontSize: "12px" }}>3.</b> "Good
                afternoon,
                <br /> it's nice to see you."
              </Typography>
              <Typography
                sx={{ fontWeight: 700, fontSize: "12px", textAlign: "end" }}
              >
                Afternoon
                <br />
                Anytime
              </Typography>
            </Box>
            <Box
              sx={{
                width: "265px",
                height: "33px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  width: "147px",
                  lineHeight: "14.63px",
                  height: "30px",
                }}
              >
                <b style={{ fontWeight: 700, fontSize: "12px" }}>4.</b> "Have a
                good night,
                <br /> see you tomorrow."
              </Typography>
              <Typography
                sx={{ fontWeight: 700, fontSize: "12px", textAlign: "end" }}
              >
                Night
                <br />
                Evening
              </Typography>
            </Box>
            <Box
              sx={{
                width: "265px",
                height: "33px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  width: "147px",
                  lineHeight: "14.63px",
                  height: "30px",
                }}
              >
                <b style={{ fontWeight: 700, fontSize: "12px" }}>5.</b> "Take
                care,
                <br /> good night!"
              </Typography>
              <Typography
                sx={{ fontWeight: 700, fontSize: "12px", textAlign: "end" }}
              >
                Night
                <br />
                Evening
              </Typography>
            </Box>
          </Stack>
        </Stack>

        {/* imagen */}
        <img
          style={{ width: "231px", height: "300px", marginLeft: "35.4px" }}
          src={imagen1}
          alt=""
        />
      </Box>

      {/* titulo: Grammar exercises */}
      <Box
        sx={{
          width: "570px",
          minHeight: "41px",
          bgcolor: "#D9E8FF",
          borderRadius: "30px",
          display: "flex",
          alignItems: "center",
          marginLeft: "33px",
          marginTop: "33px",
        }}
      >
        <Typography
          variant="h6"
          component="h2"
          sx={{
            color: "#164773",
            fontWeight: 700,
            ml: "35px",
            fontSize: "20px",
          }}
        >
          3. Grammar Exercise:
        </Typography>
      </Box>

      {/* ejercicio */}
      <Box
        component="article"
        sx={{
          display: "flex",
          alignItems: "center",
          marginLeft: "33px",
          marginTop: "24px",
        }}
      >
        {/* actividad */}
        <Box
          sx={{
            width: "303.7px",
            height: "273px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* titulo actividad*/}
          <Stack
            sx={{
              width: "303.7px",
              height: "39px",
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 2,
            }}
          >
            <ModalExercises />
            <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>
              Formal vs. Informal Address
            </Typography>
          </Stack>

          {/* actividad a hacer */}
          <Stack
            sx={{
              height: "222px",
              width: "252px",
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
              marginTop: "12px",
            }}
          >
            <Stack>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  lineHeight: "14.63px",
                }}
              >
                <b style={{ fontWeight: 700, fontSize: "12px" }}>1.</b> "Hi
                there! How are you doing?"
              </Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "12px" }}>
                (Informal / Formal)
              </Typography>
            </Stack>

            <Stack>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  lineHeight: "14.63px",
                }}
              >
                <b style={{ fontWeight: 700, fontSize: "12px" }}>2.</b> "Good
                evening, Professor Smith. May I enter?"
              </Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "12px" }}>
                (Formal / Informal)
              </Typography>
            </Stack>

            <Stack>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  lineHeight: "14.63px",
                }}
              >
                <b style={{ fontWeight: 700, fontSize: "12px" }}>3.</b> "Sup?
                Anything fun happening tonight?"
              </Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "12px" }}>
                (Informal / Formal)
              </Typography>
            </Stack>

            <Stack>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  lineHeight: "14.63px",
                }}
              >
                <b style={{ fontWeight: 700, fontSize: "12px" }}>4.</b> "Hey,
                buddy! Long time no see!"
              </Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "12px" }}>
                (Informal / Formal)
              </Typography>
            </Stack>
          </Stack>
        </Box>

        {/* imagen */}
        <img
          style={{ width: "231px", height: "263px", marginLeft: "35.3px" }}
          src={imagen2}
          alt=""
        />
      </Box>

      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>9</Typography>
      </Box>
    </Stack>
  );
};

export default page80;
