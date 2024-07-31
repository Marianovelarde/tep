import { Box } from "@mui/material"


export const BoxShadowContainer = ({ children, colorBox, colorShadow, width, height }) => {
    return (
        <Box
            sx={{
                mt: "0.75rem",
                ml: "2.62rem",
                width: width ? `${width}` : "33.875rem",
                height: height ? `${height}` : "9.875rem",
                bgcolor: colorBox ? colorBox : "#D9E8FF",
                borderRadius: "1.25rem",
                boxShadow: `0.62rem 0.62rem 0 0 ${colorShadow ? colorShadow : "#4F8AE3"}`
            }}
        >
            <Box sx={{
                width: width ? width : "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center"
            }}>
                {children}
            </Box>
        </Box>
    )
}