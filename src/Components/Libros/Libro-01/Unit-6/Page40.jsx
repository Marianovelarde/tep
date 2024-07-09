import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page40_1.png";
import imagen2 from "../../../../assets/imgBookPages/page40_2.png";
import imagen3 from "../../../../assets/imgBookPages/page40_3.jpeg";

export default function Page40() {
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
      <Box sx={{ position: "relative" }}>
        <img
          src={imagen1}
          alt=""
          style={{ width: "100%", height: "300px", objectFit: "cover" }}
        />
        <h3
          className="unit"
          style={{ position: "absolute", top: -30, left: 0 }}
        >
          Unit 6:
        </h3>
        <h3
          className="bigBookTitles"
          style={{
            position: "absolute",
            bottom: -46,
            left: "50%",
            width: "350px",
            textAlign: "center",
            transform: "translateX(-50%)",
          }}
        >
          Talk about People's Jobs
        </h3>
      </Box>
      <Box className="bookContainer">
        <Box
          sx={{
            width: "90%",
            margin: "0 auto",
            marginTop: "60px",
            fontSize: "1rem",
            textAlign: "justify",
          }}
        >
          <p>
            Most people work five days a week. They work in different places
            like offices, schools, and shops. Some people work in hospitals.
            They are doctors or nurses. Other people work in restaurants. They
            cook food or serve people. Many people work on computers. They write
            emails and make reports. Jobs are important for people. They help
            people earn money and do what they like
          </p>
        </Box>
      </Box>
      <Box>
        <img
          src={imagen2}
          alt=""
          style={{
            width: "300px",
            height: "300px",
            objectFit: "cover",
            borderRadius: "100%",
            position: "absolute",
            left: -30,
            bottom: -30,
            border: "6px solid #718EBF",
          }}
        />
        <img
          src={imagen3}
          alt=""
          style={{
            width: "300px",
            height: "300px",
            objectFit: "cover",
            borderRadius: "100%",
            position: "absolute",
            right: -30,
            bottom: -30,
            border: "6px solid #718EBF",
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>60</Typography>
      </Box>
    </Stack>
  );
}
