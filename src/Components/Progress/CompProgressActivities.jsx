import { useTheme } from "@emotion/react";
import { Box, LinearProgress, Stack, Typography, useMediaQuery } from "@mui/material";

const CompProgressActivities = ({ value, statistics = false, color = "quinary" }) => {

  const theme = useTheme();
  const lg = useMediaQuery(theme.breakpoints.up("lg"));

  return (
    <Box
      sx={{
        maxWidth: !lg ? "100%" : (statistics ? undefined : "300px"),
        width: !lg ? "100%" : (statistics ? "100%" : undefined),
        borderRadius: "4px",
        height: "24px",
        marginTop: !statistics ? "30px" : undefined,
      }}
    >
      {!statistics && (
        <Box
          sx={{
            minWidth: 35,
            display: "flex",
            flexDirection: "row",
            justifyContent: "Space-between",
            alingitems: "center",
            color: "#475367",
            marginBottom: "5px",
          }}
        >
          <Typography variant="p" sx={{ fontSize: "12px" }}>
            Task progress
          </Typography>
          <Typography variant="p" sx={{ fontSize: "12px" }}>
            {value}%
          </Typography>
        </Box>
      )}

      <Box sx={{ width: "100%", mr: 1 }}>
        <LinearProgress
          variant="determinate"
          value={value}
          color={color}
          sx={{ width: "100%", borderRadius: "20px", height: "7px" }}
        />
      </Box>

      {statistics && (
        <Stack
          sx={{
            display: "flex",
            alignItems: "end",
            justifyContent: "center",
            width: "100%",
            marginTop: "5px",
          }}
        >
          <Typography variant="p" sx={{ fontSize: "12px", color: "#475367" }}>
            {value}%
          </Typography>
        </Stack>
      )}
    </Box>
  );
};

export default CompProgressActivities;
