import { Box, Container, Typography } from "@mui/material"

export const UnitTitle = (name,fontSize) => {
    return (
        <Container>
            <Box>
                <Typography
                    className="unit"
                    sx={{
                        fontSize: fontSize ? fontSize : "1.5rem",
                        position: "absolute",
                        top: "0rem",
                        left: 0,
                        fontWeight: 700
                    }}>
                    {name}


                </Typography>
            </Box>
        </Container>
    )
}