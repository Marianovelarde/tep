import {
  Box,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page144_1.png";
import rectangulo1 from "../../../../assets/imgBookPages/page144_1.1.png";
import imagen2 from "../../../../assets/imgBookPages/page144_2.png";
import imagen3 from "../../../../assets/imgBookPages/page144_3.png";
import imagen4 from "../../../../assets/imgBookPages/page144_4.png";
import ModalExercises from "../../../ModalExercises/ModalExercises";
const Page144 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "100%",
          paddingX: "45px",
          height: "100%",
          paddingTop: "43px",
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 600,
            lineHeight: "14.64px",
            height: "15px",
            marginLeft: "5px",
          }}
        >
          Activity:
        </Typography>
        <Box
          sx={{ width: "517px", border: "2px solid #8988AA", marginTop: "9px" }}
        ></Box>
        <Box
          sx={{
            width: "100%",
            height: "30px",
            display: "flex",
            gap: "11px",
            marginTop: "10px",
          }}
        >
          <ModalExercises />
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 600,
              lineHeight: "14.63px",
              width: "509px",
            }}
          >
            Read the texts again. Are the statements true (T) or false (F)?
            Correct the false statements
          </Typography>
        </Box>
        <List
          sx={{
            width: "274px",
            display: "flex",
            flexDirection: "column",
            gap: "50px",
            marginTop: "46px",
          }}
        >
          <ListItem
            disablePadding
            sx={{ gap: "6px", width: "100%", height: "15px" }}
          >
            <ListItemText>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  height: "100%",
                }}
              >
                ·
              </Typography>
            </ListItemText>
            <ListItemText>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  width: "265px",
                  height: "100%",
                }}
              >
                Amy bought summer clothes at full price.
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem
            disablePadding
            sx={{
              display: "flex",
              alignItems: "start",
              gap: "6px",
              width: "100%",
              height: "30px",
            }}
          >
            <ListItemText>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  height: "100%",
                }}
              >
                ·
              </Typography>
            </ListItemText>
            <ListItemText>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  width: "265px",
                  height: "100%",
                }}
              >
                Brian originally went to the mall to buy a fitness band.
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem
            disablePadding
            sx={{ width: "100%", height: "15px", gap: "6px" }}
          >
            <ListItemText>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  height: "100%",
                }}
              >
                ·
              </Typography>
            </ListItemText>
            <ListItemText>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  width: "265px",
                  height: "100%",
                }}
              >
                Clara's sister bought a yellow backpack
              </Typography>
            </ListItemText>
          </ListItem>
          <ListItem
            disablePadding
            sx={{
              display: "flex",
              alignItems: "start",
              gap: "6px",
              width: "100%",
              height: "30px",
            }}
          >
            <ListItemText>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  height: "100%",
                }}
              >
                ·
              </Typography>
            </ListItemText>
            <ListItemText>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  width: "265px",
                  height: "100%",
                }}
              >
                Brian did not buy a new charger because he bought a fitness
                band.
              </Typography>
            </ListItemText>
          </ListItem>
        </List>
      </Box>

      <Box
        sx={{
          width: "236.65px",
          height: "228.55px",
          border: "4px solid #00000014",
          boxShadow: "0 4px 4px #00000040",
          transform: "rotate(10deg)",
          position: "absolute",
          top: "269.33px",
          right: "29px",
          display: "flex",
          justifyContent: "center",
          paddingTop: "24px",
        }}
      >
        <img
          style={{ width: "210.56px", height: "186.28px", objectFit: "cover" }}
          src="https://s3-alpha-sig.figma.com/img/36b8/8799/5b4604c01aa90cf94de82c40bd866d18?Expires=1721606400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=HLcV0XvGTP5cLwkmMEPsbfJbO~h-l5WR7UvwJrOhSqB5iGpBUmJ-RTLxjGa4D-g80dXMIZ-ehyyd6WnIMxCh2~nnHryhJX8A8X4ZazIoEKP5DDsAUvcopu8R1p0O1s1l9lOryivxmZ7Unl0DdK6k2nuk8DB-Io~8i-q0MZqkuK5sQRhUJgEho4TzSk1QzmnYR4cmLWkfIdYGWkXYuspt~HHN2gb-4~KuI359syqS3-Lx51PfJSPIn8g8n4u~J5bfzPmRY3qXM7cA4lI8PCE5XvhQK~eaxTB9TVngzTa~ID3IoBytQMZdTgUa7ZJ1zx6YybyW8Ntvg7b2EQuelyObtQ__"
          alt=""
        />
        <img
          style={{
            width: "91.89px",
            height: "91.89px",
            position: "absolute",
            top: 0,
            transform: "rotate(-10deg) translate(15px,-50px)",
          }}
          src={imagen2}
          alt=""
        />
      </Box>
      <Box
        sx={{
          width: "236.65px",
          height: "228.55px",
          border: "4px solid #00000014",
          boxShadow: "0 4px 4px #00000040",
          transform: "rotate(-10deg)",
          position: "absolute",
          top: "482.21px",
          left: "37px",
          display: "flex",
          justifyContent: "center",
          paddingTop: "24px",
        }}
      >
        <img
          style={{ width: "210.56px", height: "186.28px", objectFit: "cover" }}
          src="https://s3-alpha-sig.figma.com/img/ef25/8ac3/69606383d5f8978f46e8757005be1a2e?Expires=1721606400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=I6bcD0SFNwkAq8uiNNVrcZSA~UQ5Lg8Iuh0ZviF69UMeSq0uSPV1gWL1eKcanSIvKxEuQBu4CT5ywTNF7PkVg7ZRMTKgFi5njKU92IJq7RbZxOHFCzTz0gu607137GGkOsAfrl6xn6bxihJyJ-0m-7PYTKmAa5LqpJYi44f~IwR4-xA7NIaPvYqhBt7l-JyvE-Kmh9lLXX3-kR-84KRMlPXT24wXwubzYphHzQNupIhhNBjVwEcn2RZzDtryCR5nGEZpK-O00DBuBcnR0h-cjkYZwCYGh9EGvBmegoF9WkuUV7Kfz9kewNRwKK-S4ljko30TxHlvl7api~OmofCqAQ__"
          alt=""
        />
        <img
          style={{
            width: "91.89px",
            height: "91.89px",
            position: "absolute",
            top: 0,
            transform: "rotate(10deg) translate(-5px,-50px)",
          }}
          src={imagen4}
          alt=""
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>79</Typography>
      </Box>
    </Stack>
  );
};

export default Page144;
