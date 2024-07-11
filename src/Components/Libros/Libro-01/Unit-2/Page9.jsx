import {
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import volume from "../../../../assets/imgBookPages/page85_volume.png";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import imagen1 from "../../../../assets/imgBookPages/page9_1.jfif";
import imagen2 from "../../../../assets/imgBookPages/page9_2.jfif";
import imagen3 from "../../../../assets/imgBookPages/page9_3.jfif";

export default function Page9() {
  return (
    <section>
      <Stack
        sx={{
          width: "630px",
          height: "842px",
          position: "relative",
          border: 1,
          display: "flex",
          flexDirection: "column",
          backgroundImage: `url(${imagen3})`,
          backgroundSize: "cover",
        }}
      >
        <Box
          sx={{
            display: "flex",
          }}
        >
          <img
            style={{ width: "50%", height: "280px", objectFit: "cover" }}
            src={imagen1}
            alt=""
          />
          <img
            style={{ width: "50%", height: "280px", objectFit: "cover" }}
            src={imagen2}
            alt=""
          />
          <Typography
            sx={{
              position: "absolute",
              top: "0",
              width: "130px",
              borderRadius: "0 50px 50px 0",
              paddingY: "7px",
              textAlign: "center",
              fontSize: "20px",
              fontWeight: 700,
              bgcolor: "#D9E8FF",
              fontStyle: "italic",
            }}
          >
            Unit 2:
          </Typography>
        </Box>

        <Box
          component="div"
          sx={{
            width: "320px",
            margin: "0 auto",
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            textAlign: "center",
            marginTop: "-20px",
          }}
        >
          <Typography
            sx={{
              paddingY: "5px",
              display: "inline-block",
              fontWeight: 700,
              fontSize: "1.7rem",
              fontStyle: "italic",
            }}
          >
            Look at that book
          </Typography>
        </Box>

        <Box sx={{ width: "85%", margin: "0 auto" }}>
          <Typography
            sx={{
              fontWeight: "normal",
              textAlign: "justify",
              fontSize: "1rem",
              marginTop: "35px",
              lineHeight: 1.2,
            }}
          >
            In an office and a classroom, you can find many common objects. In
            the office, you will see desks, computers, chairs, and telephones.
            People use these things to work and communicate. In the classroom,
            there are desks, chairs, books, and pencils. Students use these
            items to learn and write. Both places are important for different
            reasons, and these objects help people do their tasks.
          </Typography>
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
          <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>11</Typography>
        </Box>
      </Stack>
    </section>
  );
}
