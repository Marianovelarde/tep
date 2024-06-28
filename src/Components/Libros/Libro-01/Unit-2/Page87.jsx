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
import imagen1 from "../../../../assets/imgBookPages/page87_1.png";
import imagen2 from "../../../../assets/imgBookPages/page87_2.png";
import imagen3 from "../../../../assets/imgBookPages/page87_3.png";
import imagen4 from "../../../../assets/imgBookPages/page87_4.png";
import imagen5 from "../../../../assets/imgBookPages/page87_5.png";
import imagen6 from "../../../../assets/imgBookPages/page87_6.png";
import imagen7 from "../../../../assets/imgBookPages/page87_7.png";

export default function Page87() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        position: "relative",
        border: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Box
          component="div"
          sx={{
            minHeight: "41px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "35px",
          }}
        >
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <Typography
            sx={{
              borderRadius: "20px",
              bgcolor: "#D9E8FF",
              ml: "10px",
              fontWeight: 700,
              fontSize: "20px",
              color: "#164773",
              padding: "6px",
            }}
          >
            4.- Replace the Nouns with the Correct Personal Pronouns:
          </Typography>
        </Box>
        <Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              marginTop: "25px",
            }}
          >
            <List
              sx={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "sans-serif",
                fontSize: ".9rem",
              }}
            >
              <ListItem>
                <span style={{ fontWeight: "bold", marginRight: "4px" }}>
                  1. John
                </span>
                is from Canada.
              </ListItem>
              <ListItem>
                2. I see{" "}
                <span style={{ fontWeight: "bold", margin: "0 4px" }}>
                  Mary and John
                </span>{" "}
                at the park.
              </ListItem>
              <ListItem>
                <span style={{ fontWeight: "bold", marginRight: " 4px" }}>
                  3. Lisa
                </span>{" "}
                has a book.
              </ListItem>
              <ListItem>
                <span style={{ fontWeight: "bold", marginRight: " 4px" }}>
                  4. The dog
                </span>{" "}
                is big.
              </ListItem>
              <ListItem>
                <span style={{ fontWeight: "bold", marginRight: " 4px" }}>
                  5. My parents
                </span>{" "}
                are nice.
              </ListItem>
              <ListItem>
                <span style={{ fontWeight: "bold", marginRight: " 4px" }}>
                  6. Tom and I
                </span>{" "}
                are friends.
              </ListItem>
            </List>

            <img
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
              src={imagen1}
              alt=""
            />
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "90%",
          margin: "35px auto 0 auto",
        }}
      >
        <Box>
          <ModalExercises />
        </Box>
        <Typography
          sx={{
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            fontWeight: 700,
            fontSize: "20px",
            color: "#164773",
            padding: "10px 15px",
            flexGrow: 1,
            ml: "10px",
          }}
        >
          5.- Choose the Correct Possessive Adjective:
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "20px",
          marginTop: "25px",
          width: "90%",
          margin: "25px auto",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Typography sx={{ fontSize: ".8rem" }}>
            <span style={{ fontWeight: "bold", marginRight: "4px" }}>1.</span>
            This is{" "}
            <span style={{ fontWeight: "bold", marginRight: "4px" }}>
              (my/your){" "}
            </span>
            jacket
          </Typography>
          <img
            style={{
              width: "170px",
              height: "110px",
              objectFit: "cover",
            }}
            src={imagen2}
            alt=""
          />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Typography sx={{ fontSize: ".8rem" }}>
            <span style={{ fontWeight: "bold", marginRight: "4px" }}>
              2. (Their/Our)
            </span>
            cat is small.
          </Typography>
          <img
            style={{
              width: "170px",
              height: "110px",
              objectFit: "cover",
            }}
            src={imagen3}
            alt=""
          />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Typography sx={{ fontSize: ".8rem" }}>
            <span style={{ fontWeight: "bold", marginRight: "4px" }}>
              3. (His/Her)
            </span>
            ball is red.
          </Typography>
          <img
            style={{
              width: "170px",
              height: "110px",
              objectFit: "cover",
            }}
            src={imagen4}
            alt=""
          />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Typography sx={{ fontSize: ".8rem" }}>
            <span style={{ fontWeight: "bold", marginRight: "4px" }}>
              4. (Your/Their)
            </span>
            book is new.
          </Typography>
          <img
            style={{
              width: "170px",
              height: "110px",
              objectFit: "cover",
            }}
            src={imagen5}
            alt=""
          />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Typography sx={{ fontSize: ".8rem" }}>
            <span style={{ fontWeight: "bold", marginRight: "4px" }}>
              5. (My/Our)
            </span>
            teacher is good.
          </Typography>
          <img
            style={{
              width: "170px",
              height: "110px",
              objectFit: "cover",
            }}
            src={imagen6}
            alt=""
          />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Typography sx={{ fontSize: ".8rem" }}>
            <span style={{ fontWeight: "bold", marginRight: "4px" }}>
              6. (Her/Their)
            </span>
            shoes are blue
          </Typography>
          <img
            style={{
              width: "170px",
              height: "110px",
              objectFit: "cover",
            }}
            src={imagen7}
            alt=""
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>15</Typography>
      </Box>
    </Stack>
  );
}
