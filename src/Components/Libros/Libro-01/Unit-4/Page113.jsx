import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page113_1.png";
import imagen2 from "../../../../assets/imgBookPages/page113_2.png";
import imagen3 from "../../../../assets/imgBookPages/page113_3.png";

export default function Page113() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
        fontSize: ".8rem",
        backgroundColor: "#D9E8FF",
      }}
    >
      <Box className="bookContainer">
        <h3
          style={{
            color: "#164773",
            fontSize: "1.2rem",
            marginTop: "30px",
            width: "80%",
            marginLeft: "50px",
            textTransform: "uppercase",
            marginBottom: "80px",
          }}
        >
          2.- Practice: describe the following photo, and put in practice all
          the tips mentioned before
        </h3>

        <Box sx={{ width: "90%", margin: "0 auto", position: "relative" }}>
          <img
            src={imagen2}
            alt=""
            style={{
              position: "absolute",
              right: -50,
              top: -80,
            }}
          />
          <img
            src={imagen3}
            alt=""
            style={{
              position: "absolute",
              left: -60,
              bottom: -70,
            }}
          />
          <img
            src={imagen1}
            alt=""
            style={{
              width: "100%",
              objectFit: "cover",
              borderRadius: "30px",
              border: "10px solid #fff",
            }}
          />
        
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>49</Typography>
      </Box>
    </Stack>
  );
}
