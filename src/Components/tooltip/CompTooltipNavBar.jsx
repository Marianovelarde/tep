import { Stack, Tooltip, tooltipClasses } from "@mui/material";

const CompTooltipNavBar = ({ icon, text }) => {
  return (
    <Tooltip
      title={text}
      sx={{
      cursor: "pointer"
      }}
      slotProps={{
        popper: {
          sx: {
            [`&.${tooltipClasses.popper}[data-popper-placement*="bottom"] .${tooltipClasses.tooltip}`]:
              {
                marginTop: '5px',
              },
            [`&.${tooltipClasses.popper}[data-popper-placement*="top"] .${tooltipClasses.tooltip}`]:
              {
                marginBottom: '0px',
              },
            [`&.${tooltipClasses.popper}[data-popper-placement*="right"] .${tooltipClasses.tooltip}`]:
              {
                marginLeft: '0px',
              },
            [`&.${tooltipClasses.popper}[data-popper-placement*="left"] .${tooltipClasses.tooltip}`]:
              {
                marginRight: '0px',
              },
          },
        },
      }}
    >
      <Stack width="20px">
        <img src={icon} alt="" style={{color: "red"}}/>
      </Stack>
    </Tooltip>
  );
}

export default CompTooltipNavBar;
