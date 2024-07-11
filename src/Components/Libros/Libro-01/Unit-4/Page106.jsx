import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page106_1.png";
import imagen2 from "../../../../assets/imgBookPages/page106_2.png";
import imagen3 from "../../../../assets/imgBookPages/page106_3.png";

export default function Page106() {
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
        <Box
          sx={{
            margin: "20px 0 0 0",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <h3 className="blueTitleWBG" style={{ width: "100%" }}>
            12.- Reading Activity: Family Descriptions
          </h3>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              borderRadius: "10px 10px 0 0",
              backgroundColor: "#D9E8FF",
              display: "grid",
              gridTemplateColumns: "1fr 3fr",
              gap: "30px",
              padding: "10px",
              alignItems: "center",
            }}
          >
            <img
              src={imagen1}
              alt=""
              style={{ width: "200px", height: "150px", objectFit: "cover" }}
            />
            <p>
              My mother's sister, Aunt Emma, is the most cheerful person in our
              family. She always wears colorful dresses and has a warm smile for
              everyone she meets. She has two children, a boy and a girl, and
              they live in a big yellow house with a lovely garden out front.
              Aunt Emma loves gardening and often spends her weekends planting
              flowers and vegetables.
            </p>
          </Box>
          <Box
            sx={{
              backgroundColor: "#FED98B",
              display: "grid",
              gridTemplateColumns: "1fr 3fr",
              gap: "30px",
              padding: "10px",
              alignItems: "center",
            }}
          >
            <img
              src={imagen2}
              alt=""
              style={{ width: "200px", height: "130px", objectFit: "cover" }}
            />
            <p>
              Uncle Alex is quite the adventurer and has stories from all around
              the world. He has a small white dog named Snowy that he rescued
              during one of his travels. Every morning, without fail, he takes
              Snowy for a long walk in the park by the river. Uncle Alex is also
              a great cook and often brings delicious homemade pastries when he
              visits us.
            </p>
          </Box>{" "}
          <Box
            sx={{
              borderRadius: "0 0 10px 10px",
              backgroundColor: "#D9E8FF",
              display: "grid",
              gridTemplateColumns: "1fr 3fr",
              gap: "30px",
              padding: "10px",
              alignItems: "center",
            }}
          >
            <img
              src={imagen3}
              alt=""
              style={{ width: "200px", height: "110px", objectFit: "cover" }}
            />
            <p>
              My brother has a daughter named Lily. She is very happy and full
              of energy. Lily is four years old. She loves to learn new things.
              She goes to a kindergarten near our house every day. Lily really
              likes painting. She often comes home with paint on her hands from
              her art.
            </p>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            margin: "30px 0",
          }}
        >
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <p style={{ fontWeight: "bold" }}>
            Now choose the correct answer, True or False, based on the
            descriptions
          </p>
        </Box>

        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginLeft: "40px",
          }}
        >
          <li>
            <span style={{ fontWeight: "bold" }}>1. </span>Aunt Emma has a big
            yellow house with a garden.
          </li>
          <li>
            <span style={{ fontWeight: "bold" }}>2. </span>Aunt Emma doesn’t
            like gardening.
          </li>
          <li>
            <span style={{ fontWeight: "bold" }}>3. </span>Uncle Alex has a cat
            named Snowy.
          </li>
          <li>
            <span style={{ fontWeight: "bold" }}>4. </span>Uncle Alex likes to
            cook and makes pastries.
          </li>
          <li>
            <span style={{ fontWeight: "bold" }}>5. </span>Lily is my brother's
            daughter; she is my niece.
          </li>
          <li>
            <span style={{ fontWeight: "bold" }}>6. </span>Lily enjoys painting
            and learning.
          </li>
        </ul>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>42</Typography>
      </Box>
    </Stack>
  );
}
