import { Box, Typography } from "@mui/material"

export const SubTitle = (name,marginTop,fontSize) => {
    return (
        <Box sx={{ marginLeft: "2.5rem" }}>
            <Typography
                className="blueTitleWBG"
                sx={{
                    display: "inline-block",
                    mt: marginTop ? marginTop : "2.75rem",
                    p: "0.5rem 2rem 0.5rem 2rem",
                    width: "10rem",
                    fontSize: fontSize ? fontSize : "1.2rem",
                }}
            >
                {name}
            </Typography>
        </Box>
    )
}