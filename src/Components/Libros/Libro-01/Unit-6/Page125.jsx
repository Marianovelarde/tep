import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page125_1.jpeg";
import imagen2 from "../../../../assets/imgBookPages/page125_2.jpeg";
import imagen3 from "../../../../assets/imgBookPages/page125_3.jpeg";
import imagen4 from "../../../../assets/imgBookPages/page125_4.jpeg";
import imagen5 from "../../../../assets/imgBookPages/page125_5.jpeg";
import imagen6 from "../../../../assets/imgBookPages/page125_6.jpeg";

export default function Page125() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">4.- Practice Exercises:</h3>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">63</p>
      </Box>
    </Stack>
  );
}
