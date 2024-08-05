import { useTheme } from "@emotion/react"
import { Box, Container, useMediaQuery } from "@mui/material"


export const IndexItem = ({ children, width }) => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

    return (
        <Container sx={{
            width: isMobile ? "100%" : "40rem",
            height: isMobile ? "33rem" : "52.5rem",
            maxHeight: "100vh",
            padding: 0,
            display: "flex",
            margin: isMobile ? "1rem" : "auto"
        }}
        >
            <Box sx={{
                width: width ? width : "100%",
                height: "100%",
                border: 1,
                margin: isMobile ? "1rem" : "auto"

            }
            }>
                {children}
            </Box>
        </Container>
    )
}