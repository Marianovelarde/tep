import { Box, Container, Typography } from "@mui/material"

export const PageNumber = ({number}) => {
    return (
        <Container>
            <Box
                sx={{
                    width: "100%",
                    textAlign: "center",
                    position: "absolute",
                    bottom: ".56rem",
                    height: "1rem",
                }}
            >
                <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>{number}</Typography>
            </Box>
        </Container >
    )
}