import { Box } from "@mui/material";
import imagen from "../../assets/imgBookPages/bookheader.png";

export default function BookHeader() {
  return (
    <Box
      sx={{
        width: "100%",
        borderBottom: "1px solid #CCC",
        marginBottom: "30px",
      }}
    >
      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <a href="http://localhost:5173/homeTeacher/contenido">
          <img
            src={imagen}
            alt=""
            style={{ width: "120px", height: "100px", objectFit: "cover" }}
          />
        </a>
      </Box>
    </Box>
  );
}
