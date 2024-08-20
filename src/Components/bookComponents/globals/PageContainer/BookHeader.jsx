import { Box } from "@mui/material";
import imagen from "../../../../../public/bookheader.png";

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
        <a href="/homeStudent/content/1">
          <img
            src={imagen}
            alt=""
            style={{ width: "7.5rem", height: "6.25rem", objectFit: "cover" }}
          />
        </a>
      </Box>
    </Box>
  );
}
