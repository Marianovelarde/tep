import { Stack, Typography, Box } from "@mui/material";

import ModalExercises from "../../../ModalExercises/ModalExercises";
import Img6501 from "../../../../assets/ImgLibro1/Unit-10/Img6501.png";
import Img6502 from "../../../../assets/ImgLibro1/Unit-10/Img6502.png";
import Img6503 from "../../../../assets/ImgLibro1/Unit-10/Img6503.png";
import Img6504 from "../../../../assets/ImgLibro1/Unit-10/Img6504.png";

export default function Pge65() {
  const texts = [
    { index: "1", text: "Tom has a big table in his kitchen " },
    { index: "2", text: "Tom loves cooking in his kitchen.  " },
    { index: "3", text: " Sarah has one bedside table in her bedroom.  " },
    { index: "4", text: " Sarah has a desk for studying in her bedroom. " },
    { index: "5", text: " Alex has a TV in the living room.  " },
    { index: "6", text: "Alex has a piano in the living room.  " },
    { index: "7", text: "Lisa's bathroom does not have a shower. " },
    {
      index: "8",
      text: "There is a mirror above the sink in Lisa's bathroom. ",
    },
  ];
  return (
    <Stack
      sx={{

        width: "630px",
        height: "842px",
        border: "1px solid ",
      }}
    >
      <Stack sx={{
        width: "552px",
        ml: "33px"
      }}>
        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "244px",
            height: "41px",
            p: "6px",
            mt: "44px",

          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              m: "auto",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            6.- LISTENING
          </Typography>
        </Stack>
        <Stack sx={{ display: "flex", flexDirection: "row", mt: "20px" }}>
          <ModalExercises />
          <Typography sx={{ m: "auto 20px", fontSize: "12px" }}>
            Based on the listening please mark true or false
          </Typography>
        </Stack>
        <Stack sx={{ height: "273px" }}>
          {texts.map((item, index) => (
            <Typography key={index} sx={{ fontWeight: 400, m: "8px", fontSize: "12px" }}>
              {" "}
              <strong>{item.index}.</strong> {item.text}
            </Typography>
          ))}
        </Stack>

        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "25px",
            width: "528px",
            height: "80px",
            p: "0px 10px",
            mt: "28px"

          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              m: "auto 30px",
              color: "#164773",
              fontWeight: 800,
              width: "478px",
              height: "63px"
            }}
          >
            7.- MATCH THE DESCRIPTIONS WITH THE CORRECT PICTURE
          </Typography>
        </Stack>
        <Stack sx={{ display: "flex", flexDirection: "row", mt: "28px" }}>
          <ModalExercises />
          <Typography sx={{ m: "auto 20px" }}>
            Match the descriptions with the correct picture
          </Typography>
        </Stack>
        <Stack sx={{ display: "flex", flexDirection: "row", m: "33px auto" }}>
          <img
            src={Img6501}
            alt="foto"
            style={{ width: "120px", height: "102px", marginLeft: "0px" }}
          />
          <img
            src={Img6502}
            alt="foto"
            style={{ width: "120px", height: "102px", marginLeft: "12px" }}
          />
          <img
            src={Img6503}
            alt="foto"
            style={{ width: "120px", height: "102px", marginLeft: "20px" }}
          />
          <img
            src={Img6504}
            alt="foto"
            style={{ width: "120px", height: "102px", marginLeft: "20px" }}
          />
        </Stack>
        <Stack sx={{ m: "60px auto 5px" }}>
          <Box
            sx={{
              textAlign: "center",
              position: "absolute",
              bottom: "148px",
              alignItems:"center",
              left:"539px"
            }}
          >
            <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>105</Typography>
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
}
