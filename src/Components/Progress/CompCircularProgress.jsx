import { useTheme } from "@emotion/react";
import { Box, CircularProgress, Typography, useMediaQuery } from "@mui/material"

const CompCircularProgress = ({value}) => {
  const theme = useTheme();
  const xl = useMediaQuery(theme.breakpoints.up("xl"));

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress variant="determinate" size={xl ? 180 : 120} value={value}sx={{color: "#46BD84"}} />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="caption" component="div" sx={{fontSize: "25px", color: "#46BD84", fontWeight: 700}}>
          Unit 1
        </Typography>
      </Box>
    </Box>
  )
}

export default CompCircularProgress