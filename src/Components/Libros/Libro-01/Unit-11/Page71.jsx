import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../ModalExercises/ModalExercises";
import volume from "../../../../assets/imgBookPages/blueVolume.png";
import imagen1 from "../../../../assets/imgBookPages/page71_1.png";
import imagen2 from "../../../../assets/imgBookPages/page71_2.png";
import imagen3 from "../../../../assets/imgBookPages/page71_3.png";

const Page71 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "598px",
          height: "100%",
          paddingTop: "42px",
          paddingLeft: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "13px" }}>
          <Box
            sx={{
              width: "293px",
              height: "41px",
              marginLeft: "4px",
              display: "flex",
              alignItems: "center",
              borderRadius: "20px",
              bgcolor: "#D9E8FF",
            }}
          >
            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: 700,
                lineHeight: "24.38px",
                color: "#164773",
                paddingLeft: "32px",
              }}
            >
              7.- Listening:
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: "11px" }}>
            <ModalExercises />
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                lineHeight: "14.63px",
                width: "318px",
              }}
            >
              Listening to Descriptions of Occupations
            </Typography>
            <img
              style={{ width: "18px", height: "18px" }}
              src={volume}
              alt=""
            />
          </Box>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "45px" }}>
          <Box
            sx={{
              width: "262px",
              height: "167px",
              bgcolor: "#FFEAB5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: "230px",
                display: "flex",
                flexDirection: "column",
                gap: "2px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                1. What is this person's job?
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                - A) Doctor
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                - B) Teacher
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                - C) Chef
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              width: "262px",
              height: "167px",
              bgcolor: "#FFEAB5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: "230px",
                display: "flex",
                flexDirection: "column",
                gap: "2px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                2. What is this person's job?{" "}
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                - A) Nurse{" "}
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                - B) Police Officer{" "}
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                - C) Bus Driver
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              width: "262px",
              height: "167px",
              bgcolor: "#FFEAB5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: "230px",
                display: "flex",
                flexDirection: "column",
                gap: "2px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                3. What is this person's job?
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                - A) Waiter
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                - B) Chef
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                }}
              >
                - C) Farmer
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <img
        style={{
          width: "300px",
          height: "auto",
          position: "absolute",
          top: "149px",
          right: 0,
          objectFit: "cover",
        }}
        src={imagen1}
        alt=""
      />
      <img
        style={{
          width: "220px",
          height: "auto",
          position: "absolute",
          top: "406px",
          right: 0,
        }}
        src={imagen2}
        alt=""
      />
      <img
        style={{
          width: "309px",
          height: "auto",
          position: "absolute",
          top: "598px",
          right: 0,
        }}
        src={imagen3}
        alt=""
      />

      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>116</Typography>
      </Box>
    </Stack>
  );
};

export default Page71;
