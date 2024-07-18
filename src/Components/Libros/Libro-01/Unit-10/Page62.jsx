import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page62_1.png";
import imagen2 from "../../../../assets/imgBookPages/page62_2.png";

export default function Page66() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
        fontSize: ".8rem",
        overflow: "hidden",
      }}
    >
      <Box sx={{ position: "relative", zIndex: 2, }}>
        <img
          src={imagen1}
          alt=""
          style={{ width: "100%", height: "300px", objectFit: "cover" }}
        />
        <h3
          className="unit"
          style={{ position: "absolute", top: -30, left: 0 }}
        >
          Unit 10:
        </h3>
        <h3
          className="bigBookTitles"
          style={{
            position: "absolute",
            bottom: -60,
            left: "50%",
            width: "526px",
            textAlign: "center",
            transform: "translateX(-50%)",
            fontSize: "35px",
          }}
        >
          HOME
        </h3>
      </Box>
      <Box className="bookContainer">
        <Box
          sx={{
            display:"flex",
            position: "absolute",
            width: "443px",
            marginLeft: "60px",
            marginTop: "90px",
            fontSize: "16px",
            zIndex: 3,
          }}
        >
          <p style={{ textAlign: "justify", width: "443px"}}>
            In our lives, our house is very special, just like a temple. A
            temple is a place where we feel peaceful and happy. In the same
            way, our house gives us comfort and joy. It is where we live
            with our family, share meals, and make memories. So, our house
            is like our temple, a place full of love and peace.
          </p>
        </Box>
      </Box>
      <Box>
        <img
          src={imagen2}
          alt=""
          style={{
            width: "635px",
            height: "541px",
            objectFit: "cover",
            position: "absolute",
            bottom: 0,
            zIndex: 0,
          }}
        />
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>100</Typography>
      </Box>
    </Stack>
  );
}
