import { Box, Typography } from "@mui/material"

export const PageNumber = ({number}) => {
    return (

            <Box
                sx={{
                    width: "100%",
                    textAlign: "center",
                    position: "absolute",
                    bottom: ".56rem",
                    height: "1rem",
                }}
            >
                <Typography sx={{ fontSize: "1.25rem", fontWeight: 600 }}>{number}</Typography>
            </Box>

    )
}