import { Box, List, ListItem, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page82_1.png";
import imagen2 from "../../../../assets/imgBookPages/page82_2.png";
import imagen3 from "../../../../assets/imgBookPages/page82_3.png";
import imagen4 from "../../../../assets/imgBookPages/page82_4.png";
import volume from "../../../../assets/imgBookPages/page82_volume.png";
import bandera1 from "../../../../assets/imgBookPages/page82_bandera1.png";
import bandera2 from "../../../../assets/imgBookPages/page82_bandera2.png";
import bandera3 from "../../../../assets/imgBookPages/page82_bandera3.png";
import bandera4 from "../../../../assets/imgBookPages/page82_bandera4.png";
import bandera5 from "../../../../assets/imgBookPages/page82_bandera5.png";
import bandera6 from "../../../../assets/imgBookPages/page82_bandera6.png";
import bandera7 from "../../../../assets/imgBookPages/page82_bandera7.png";
import bandera8 from "../../../../assets/imgBookPages/page82_bandera8.png";
import bandera9 from "../../../../assets/imgBookPages/page82_bandera9.png";
import bandera10 from "../../../../assets/imgBookPages/page82_bandera10.png";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";

const Page82 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        component="div"
        sx={{
          width: "576px",
          minHeight: "41px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          marginLeft: "27px",
          marginTop: "30px",
        }}
      >
        <Typography
          sx={{
            ml: "35px",
            fontWeight: 700,
            fontSize: "20px",
            color: "#164773",
          }}
        >
          7. Grammar Exercise:
        </Typography>
      </Box>

      <Box
        sx={{
          width: "558px",
          height: "273px",
          marginTop: "29px",
          marginLeft: "43px",
          display: "flex",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Box
            sx={{
              height: "39px",
              width: "291px",
              display: "flex",
              gap: "11px",
              alignItems: "center",
            }}
          >
            <ModalExercises />
            <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>
              Fill in the Blanks with 'am', 'is', or 'are'
            </Typography>
          </Box>

          <ul
            style={{
              fontWeight: 700,
              fontSize: "10px",
              maxWidth: "284px",
              height: "197px",
              marginTop: "24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              marginLeft: "23px",
              padding: "0px",
            }}
          >
            <li>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                I _________ from Italy.
              </Typography>
            </li>
            <li>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                He ________ from China.
              </Typography>
            </li>
            <li>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                They ________ from Germany.
              </Typography>
            </li>
            <li>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                We __________ students at the university.
              </Typography>
            </li>
            <li>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                She __________ a teacher.
              </Typography>
            </li>
            <li>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                The books _________ on the table.
              </Typography>
            </li>
            <li>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                You ________ Mexican.
              </Typography>
            </li>
          </ul>
        </Box>

        <Box
          sx={{
            width: "269px",
            height: "100%",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          <img
            style={{ width: "126px", height: "127px" }}
            src={imagen1}
            alt=""
          />
          <img
            style={{ width: "126px", height: "127px" }}
            src={imagen2}
            alt=""
          />
          <img
            style={{ width: "126px", height: "127px", marginTop: "auto" }}
            src={imagen3}
            alt=""
          />
          <img
            style={{ width: "126px", height: "127px", marginTop: "auto" }}
            src={imagen4}
            alt=""
          />
        </Box>
      </Box>

      <Box
        component="div"
        sx={{
          width: "576px",
          minHeight: "41px",
          marginTop: "43px",
          borderRadius: "20px",
          bgcolor: "#D9E8FF",
          display: "flex",
          alignItems: "center",
          marginLeft: "27px",
        }}
      >
        <Typography
          sx={{
            ml: "29px",
            fontWeight: 700,
            fontSize: "20px",
            color: "#164773",
          }}
        >
          8. Pronunciation Exercise: Stressed Syllables
        </Typography>
      </Box>

      <Box
        sx={{
          width: "100%",
          marginTop: "21px",
          display: "flex",
          marginLeft: "43px",
          gap: "11px",
          alignItems: "center",
        }}
      >
        <ModalExercises />
        <Typography sx={{ fontSize: "12px", fontWeight: "600" }}>
          Instructions:
        </Typography>
        <img style={{ width: "18px", height: "18px" }} src={volume} alt="" />
      </Box>

      <Box
        sx={{
          width: "560px",
          height: "58px",
          marginTop: "16px",
          marginLeft: "43px",
        }}
      >
        <Typography
          sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
        >
          Listen carefully and repeat the names of these countries. Pay close
          attention to the stressed syllables, which are marked in bold.
        </Typography>
      </Box>

      <Box
        sx={{
          width: "576px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          transform: "translate(0,-5px)",
          marginLeft: "27px",
        }}
      >
        <Box sx={{ width: "106px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera1}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>1. Aus</b>tralia
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "106px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera2}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>2. Mex</b>ico
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "106px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera3}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>3.</b> Switzer<b>land</b>
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "106px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera4}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>4. Can</b>ada
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "106px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera5}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>5. Ja</b>pan
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "106px", marginTop: "34px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera6}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>6. Bra</b>zil
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "106px", marginTop: "34px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera7}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>7. E</b>gypt
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "106px", marginTop: "34px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera8}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>8. It</b>aly
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "106px", marginTop: "34px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera9}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>9. In</b>dia
            </Typography>
          </Box>
        </Box>
        <Box sx={{ width: "106px", marginTop: "34px" }}>
          <img
            style={{ width: "61px", height: "57px", marginLeft: "36px" }}
            src={bandera10}
            alt=""
          />
          <Box
            sx={{
              width: "100%",
              height: "35px",
              borderRadius: "20px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, marginLeft: "10px" }}
            >
              <b>10. Ken</b>ya
            </Typography>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>6</Typography>
      </Box>
    </Stack>
  );
};

export default Page82;
