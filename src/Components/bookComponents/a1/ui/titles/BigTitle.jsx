import { Box, Typography } from "@mui/material"

export const BigTitle = (name, position, fontSize) => {
    return (

            <Box>
                <Typography
                    className="bigBookTitles"
                    sx={{
                        position: "absolute",
                        bottom: -60,
                        left: "50%",
                        width: "33rem",
                        textAlign: position === "center" ? "center" : (position === "left" ? "left" : "right"),
                        transform: "translateX(-50%)",
                        fontSize: fontSize ? fontSize : "2.2rem", 
                        padding: "0.5rem"
                      }}
                >
                    {name}
                </Typography>
            </Box>
    )
}