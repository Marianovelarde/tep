import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page66_1.png";
import imagen2 from "../../../../assets/imgBookPages/page66_2.png";
import imagen3 from "../../../../assets/imgBookPages/page66_3.png";



export default function Page66() {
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
                    Unit 11:
                </h3>
                <h3
                    className="bigBookTitles"
                    style={{
                        position: "absolute",
                        bottom: -60,
                        left: "50%",
                        width: "526px",
                        textAlign: "center",
                        transform: "translateX(-50%)",
                        fontSize:"35px"
                    }}
                >
                    Achievers
                </h3>
            </Box>
            <Box className="bookContainer">
                <Box
                    sx={{
                        width: "85%",
                        margin: "0 auto",
                        marginTop: "90px",
                        fontSize: "1rem",
                        textAlign: "justify",
                    }}
                >
                    <p>
                        Achievers are people who work hard and do very well in what they do. They set goals for themselves and try their best to reach these goals. Achievers can be students who get good grades, athletes who win games, or anyone who does something great. It is good to be an achiever because it means you are doing your best and making your dreams come true. Achievers are happy and proud of their hard work.
                    </p>
                </Box>
            </Box>
            <Box>
                <img
                    src={imagen2}
                    alt=""
                    style={{
                        width: "283px",
                        height: "283px",
                        objectFit: "cover",
                        position: "absolute",
                        bottom: 0,
                    }}
                />
                <img
                    src={imagen3}
                    alt=""
                    style={{
                        width: "362px",
                        height: "242px",
                        objectFit: "cover",
                        position: "absolute",
                        right: 25,
                        bottom: 20,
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
                <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>108</Typography>
            </Box>
        </Stack>
    );
}