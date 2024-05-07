import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const CompLinearProgress = ({value, color}) => {
  return (
    <Box sx={{ width: '100%', borderRadius: '4px', height: '24px' }}>
      <Box sx={{ width: '100%', mr: 1 }}>
        <LinearProgress variant="determinate" value={value} color={color} sx={{ width: '250px',  borderRadius: '20px', height: '12px' }}/>
      </Box>
      <Box sx={{ minWidth: 35, display: "flex", flexDirection: "row", justifyContent: "Space-between", alingitems:"center", color: "#475367", marginTop: "5px"}}>
        <Typography variant="p" sx={{fontSize: "12px"}}>Material realizado</Typography>
        <Typography variant="p" sx={{fontSize: "12px"}}>{value}%</Typography>
      </Box>
    </Box>
  );
}

export default CompLinearProgress