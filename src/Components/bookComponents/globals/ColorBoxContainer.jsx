import { Box } from "@mui/material"


export const ColorBoxContainer = ({ children, width, height, color }) => {

    return (
        <Box sx={{
            width: width ? `${width}` : '36.3rem',
            height: height ? `${height}` : 'auto',
            borderRadius: '1rem',
            marginTop: '.75rem',
            bgcolor: color ? `${color}` : '#FFFDC5',
            marginLeft: '1.3rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '.5rem'
        }}>
            {children}
        </Box>
    )
}