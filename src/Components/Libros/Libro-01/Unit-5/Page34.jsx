import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page34_1.png";
import imagen2 from "../../../../assets/imgBookPages/page34_2.png";

export default function Page22() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
      }}
    >
      <Box sx={{ position: "relative" }}>
        <img
          src={imagen1}
          alt=""
          style={{ width: "100%", height: "320px", objectFit: "cover" }}
        />
        <Typography
          sx={{
            fontStyle: "italic",
            position: "absolute",
            top: "0",
            backgroundColor: "#D9E8FF",
            borderRadius: "0 100px 100px 0",
            padding: "10px 40px",
            fontSize: "1.5rem",
            fontWeight: "700",
          }}
        >
          Unit 5:
        </Typography>
        <Typography
          sx={{
            fontStyle: "italic",
            position: "absolute",
            bottom: "50px",
            left: "50%",
            width: "350px",
            textAlign: "center",
            transform: "translateX(-50%)",
            backgroundColor: "#D9E8FF",
            borderRadius: "100px",
            padding: "10px",
            fontSize: "1.7rem",
            fontWeight: "700",
          }}
        >
          Places Exercises
        </Typography>
      </Box>

      <Box className="bookContainer">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: "-20px",
            zIndex: "99",
            position: "relative",
          }}
        >
          <img
            src={imagen2}
            alt=""
            style={{
              width: "100%",
              border: "5px solid #fff",
              height: "270px",
              objectFit: "cover",
              borderRadius: "30px",
            }}
          />
        </Box>

        <p
          style={{
            backgroundColor: "#D9E8FF",
            padding: "20px",
            border: "2px solid #167EA7",
            borderRadius: "20px",
            marginTop: "20px",
          }}
        >
          In the city, there is a very popular place called the City Park. It is
          a big park in the center of the city. Many people go to the park. They
          like it because it is beautiful and peaceful. In the park, there are
          trees, flowers, and a playground. People can walk, play, and relax.
          Children like to play on the swings. Families have picnics on sunny
          days. The City Park is a happy place for everyone in the city.
        </p>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>50</Typography>
      </Box>
    </Stack>
  );
}
