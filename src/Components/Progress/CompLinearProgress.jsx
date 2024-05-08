import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useTheme } from '@emotion/react';
import { useMediaQuery } from '@mui/material';

const CompLinearProgress = ({value, color}) => {

  const theme = useTheme();
  const xl = useMediaQuery(theme.breakpoints.up("xl"));
  const lg = useMediaQuery(theme.breakpoints.up("lg"));


  return (
    <Box sx={{ width: '100%', borderRadius: '4px', height: '24px' }}>
      <Box sx={{ width: '100%', mr: 1 }}>
        <LinearProgress
          variant="determinate"
          value={value}
          color={color}
          sx={{ 
            width: xl ? '350px' : lg ? '200px' : '150px', 
            borderRadius: '20px',
            height: '12px'
          }}
        />
      </Box>
      <Box sx={{ minWidth: 35, display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", color: "#475367", marginTop: "5px"}}>
        <Typography variant="body2" sx={{fontSize: "12px"}}>Material realizado</Typography>
        <Typography variant="body2" sx={{fontSize: "12px"}}>{value}%</Typography>
      </Box>
    </Box>
  );
}

export default CompLinearProgress;
