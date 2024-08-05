import { Box, Typography } from "@mui/material"

export const TitleIndexGradient = ({children}) => {

    return (

        <Box sx={{
            display:"flex",
            width: "36rem",
            height: "4.2rem",
            background: 'linear-gradient(to right, #CBCBD9, rgba(203, 203, 217, 0))',
            marginLeft: "-2rem",
            justifyContent: "left",
            alignItems: "center",
        }
        }>
            <Typography sx={{ marginLeft: "3.6rem", fontSize:"2.2rem", fontWeight:700, color: "#164773" }}>
                {children}
            </Typography>
        </Box>

    )
}
