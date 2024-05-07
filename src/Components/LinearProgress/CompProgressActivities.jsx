import { Box, LinearProgress, Typography } from "@mui/material"

const CompProgressActivities = ({value}) => {
  return (
    <Box sx={{ maxWidth: '300px', borderRadius: '4px', height: '24px', marginTop: "30px" }}>
      <Box sx={{ minWidth: 35, display: "flex", flexDirection: "row", justifyContent: "Space-between", alingitems:"center", color: "#475367", marginBottom: "5px"}}>
        <Typography variant="p" sx={{fontSize: "12px"}}>Task progress</Typography>
        <Typography variant="p" sx={{fontSize: "12px"}}>{value}%</Typography>
      </Box>
      <Box sx={{ width: '100%', mr: 1 }}>
        <LinearProgress variant="determinate" value={value} color="quinary" sx={{ width: '100%',  borderRadius: '20px', height: '7px' }}/>
      </Box>
    </Box>
  )
}

export default CompProgressActivities