import { useTheme } from "@emotion/react"
import { Box, Container, useMediaQuery } from "@mui/material"


export const PageBookContainer = ({ children, width, ml, mt, }) => {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

    return (
        <Box sx={{
            width: isMobile ? "100%" : "40rem",
            height: isMobile ? "33rem" : "52.5rem",
            maxHeight: "100vh",
            display: "flex",
            justifyContent: "left",
            alignItems: "center",
            margin: isMobile ? "1rem" : "auto",
            border: 1,

        }}
        >
            <Box sx={{
                width: width ? width : "100%",
                height: "100%",
                marginTop: mt ? mt : "auto",
                marginLeft: ml ? ml : "auto"
            }
            }>
                {children}
            </Box>
        </Box>
    )
}