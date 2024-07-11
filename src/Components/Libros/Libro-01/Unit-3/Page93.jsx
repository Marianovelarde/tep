import { Box, List, ListItem, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page93_1.png";
import imagen2 from "../../../../assets/imgBookPages/page93_2.png";
import imagen3 from "../../../../assets/imgBookPages/page93_3.png";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";

export default function Page93() {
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
      <Box
        component="div"
        sx={{
          minHeight: "41px",
          width: "90%",
          margin: "35px auto 0 auto",
        }}
      >
        <Typography
          sx={{
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            fontWeight: "700",
            fontSize: "1.1rem",
            color: "#164773",
            width: "300px",
            padding: "10px",
            textAlign: "center",
          }}
        >
          5.- WRITING EXERCISE
        </Typography>
      </Box>

      <Box
        sx={{
          width: "90%",
          margin: "-15px auto 30px auto",
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
        }}
      >
        <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <Typography sx={{ fontSize: ".8rem" }}>
            Write a list of items you LIKE and DON’T LIKE then share it with
            your classmates
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: "10px" }}>
          <img
            src={imagen2}
            alt=""
            style={{
              width: "70px",
              height: "70px",
              backgroundColor: "#00C938",
              border: "2px solid #008826",
              padding: "30px 0 20px 0",
              borderRadius: "50px",
            }}
          />
          <img
            src={imagen2}
            alt=""
            style={{
              border: "2px solid #B52E1C",
              width: "70px",
              height: "70px",
              backgroundColor: "#FF462D",
              padding: "30px 0 20px 0",
              borderRadius: "50px",
            }}
          />
        </Box>
      </Box>

      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Typography
          sx={{
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            fontWeight: "700",
            fontSize: "1.1rem",
            color: "#164773",
            width: "430px",
            padding: "10px",
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          6.- SPEAKING ACTIVITY: FAVORITE FOODS
        </Typography>
        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: "30px" }}
        >
          <Typography
            sx={{
              fontSize: ".8rem",
              padding: "10px 0 0 20px",
              fontWeight: "500",
            }}
          >
            Discuss with a partner: What is your favorite food and why?
          </Typography>
          <img
            src={imagen1}
            alt=""
            style={{
              width: "100%",
              height: "100px",
              objectFit: "cover",
            }}
          />
        </Box>
      </Box>

      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Typography
          sx={{
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            fontWeight: "700",
            fontSize: "1.1rem",
            color: "#164773",
            width: "480px",
            padding: "10px",
            textAlign: "center",
            margin: "30px 0",
          }}
        >
          6.- LISTENING EXERCISE: IDENTIFY FOOD ITEMS
        </Typography>

        <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <Box sx={{}}>
            <ModalExercises />
          </Box>
          <Typography sx={{ fontSize: ".8rem", width: "300px" }}>
            • Listen to an audio description of someone's fridge and list the
            food items mentioned.
          </Typography>
        </Box>

        <Box
          sx={{
            fontFamily: "Architects Daughter, cursive",
            fontSize: "1rem",
            border: "4px solid #FEC200",
            borderRadius: "20px",
            padding: "20px 30px",
            marginTop: "20px",
            position: "relative",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: "0",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <svg
              width="117"
              height="117"
              viewBox="0 0 117 117"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M81.526 46.2383L25.411 49.0664L23.0298 49.8106L34.0442 58.8902L25.411 67.6721L23.0298 70.7978H28.2394L34.9374 70.0536L65.5997 67.6721H94.1781L85.2473 58.8902L83.4612 56.3598L92.0942 46.2383H81.526Z"
                fill="#FEC200"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M30.9779 47.3201C24.8511 47.5534 21.57 48.3307 22.3008 49.3571C23.0006 50.3523 32.6417 58.0341 32.9683 58.4073C33.1238 58.5939 33.0927 58.6872 32.8128 58.8738C32.4085 59.1381 29.9671 61.6108 24.5556 66.8357C21.0724 70.1945 21.0413 70.241 21.9898 70.9097C22.8607 71.5161 27.6501 71.4696 34.5544 70.801C56.0293 68.7328 82.5424 68.5149 89.7888 68.375C93.1943 68.3128 93.6764 68.3283 94.0185 68.5616C94.4695 68.857 95.1848 68.3905 95.1848 67.7996C95.1848 67.3487 87.1764 59.4025 85.357 58.0652C84.5329 57.4587 83.802 56.8834 83.7553 56.8212C83.7087 56.7434 85.2326 55.0951 87.1297 53.1358C91.2039 48.9527 95.418 45.2829 89.5867 45.3295C57.2267 45.5006 35.0676 47.1491 30.9779 47.3201ZM90.3797 47.2733C90.3797 47.5688 84.5329 53.4001 82.3869 55.8259C82.107 56.1369 82.0293 56.5879 82.2159 56.9767C82.8223 58.3295 88.296 62.8391 91.997 66.6178C62.6537 66.6178 60.741 66.8822 27.2147 69.8056C23.6537 70.1166 23.7159 70.3656 26.4061 67.5354C29.4851 64.301 30.7446 62.9168 33.0461 60.802C34.4456 59.5113 34.881 58.7338 33.4815 57.0078C31.5843 54.6597 25.0221 49.5592 25.4109 49.4348C27.0126 48.9527 54.3965 48.1597 61.0676 47.802C63.0113 47.6932 90.3797 47.1023 90.3797 47.2733Z"
                fill="#FEC200"
              />
            </svg>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "center", gap: "5px" }}>
            <p style={{ textAlign: "center", marginBottom: "10px" }}>
              List of Food Items:
            </p>
            <svg
              width="21"
              height="19"
              viewBox="0 0 21 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M18.351 1.64076C17.1889 2.43359 16.6132 2.90061 15.1796 4.21475C13.9524 5.33341 13.9741 5.32255 13.6266 4.96415C12.9098 4.19304 10.2815 3.49794 9.53208 3.8998C9.17364 4.08442 9.21716 4.45369 9.59727 4.45369C10.629 4.46455 11.5848 4.94242 12.3993 5.62665C13.127 6.24571 13.127 6.21312 12.0953 7.23399C10.9874 8.32006 9.41263 10.1121 8.53287 11.2742L7.85951 12.1648L7.29476 11.3285C5.9589 9.3301 4.51445 8.34182 3.62387 8.80878C3.29804 8.98259 3.35235 9.0912 4.32981 10.123C5.18781 11.0244 6.07838 12.306 6.7083 13.5549C7.21874 14.5651 8.47861 14.5651 9.33661 13.1097C9.95571 12.0561 11.5522 10.047 12.8663 8.6785L14.0393 7.45123L14.3216 8.08116C16.8414 13.7179 10.6942 20.2451 5.52449 17.4214C0.24619 14.5325 1.44086 5.26824 7.19707 4.44283C8.32657 4.27992 8.34824 3.89979 7.22958 3.7586C4.34064 3.36761 0.648041 6.7887 0.257052 10.199C-0.48148 16.7046 5.93721 20.9402 12.2147 18.1056C16.0268 16.3896 17.8079 10.2207 15.4511 6.9625C15.2774 6.7236 15.1362 6.49554 15.1362 6.44118C15.1362 6.21313 17.0803 4.4754 19.1438 2.88974C21.468 1.09773 20.2625 0.337475 18.351 1.64076Z"
                fill="black"
              />
            </svg>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: "20px",
              fontSize: ".9rem",
            }}
          >
            <Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Eggs</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Orange Juice </p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Turkey</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Cheddar Cheese </p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Lasagna</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Spinach</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Carrots</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Ketchup</p>
              </Box>
            </Box>

            <Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Mustard</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p> Apple Juice</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Apples</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Oranges</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Chicken</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Broccoli</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Pasta</p>
              </Box>
              <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span
                  style={{
                    border: "1px solid #000000",
                    width: "22px",
                    height: "15px",
                  }}
                ></span>
                <p>Chocolate Cake</p>
              </Box>
            </Box>
          </Box>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>27</Typography>
      </Box>
    </Stack>
  );
}
