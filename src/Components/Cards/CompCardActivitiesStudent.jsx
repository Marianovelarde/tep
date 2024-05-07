import { Button, Paper, Stack, TableBody, TableContainer, Typography, styled } from "@mui/material";
import CompProgressActivities from "../LinearProgress/CompProgressActivities";

const CompCardActivitiesStudent = ({ state, date, value }) => {
  const StyledButton = styled(Button)(() => ({
    color: "#000",
    backgroundColor: "#2EA4FE",
    maxWidth: "200px",
    "&:hover": {
      backgroundColor: "#4da3ff",
    },
  }));

  return (
    <TableContainer variant={Paper} 
      sx={{
        width: "100%",
        borderRadius: "20px",
        padding: "15px",
        backgroundColor: "#fff",
      }}
      boxShadow="0px 0px 5px 0px rgba(0,0,0,0.5)"
    >
      <TableBody
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "start",
        }}
      >
        <Stack
          sx={{
            borderBottom: "1px solid lightgray",
            borderRight: "1px solid lightgray",
            padding: "10px",
            width: "50%",
          }}
        >
          <Typography>Unit 1</Typography>
        </Stack>

        <Stack
          sx={{
            borderBottom: "1px solid lightgray",
            borderRight: "1px solid lightgray",
            padding: "10px",
            width: "15%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#303972",
          }}
        >
          <Typography>Estado</Typography>
        </Stack>

        <Stack
          sx={{
            borderBottom: "1px solid lightgray",
            borderRight: "1px solid lightgray",
            padding: "10px",
            width: "15%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#303972",
          }}
        >
          <Typography>Fecha limite</Typography>
        </Stack>

        <Stack
          sx={{
            borderBottom: "1px solid lightgray",
            paddingBottom: "45px",
            width: "20%",
          }}
        >
        </Stack>
      </TableBody>

      <TableBody
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "start",
        }}
      >
        <Stack
          sx={{
            padding: "10px",
            paddingTop: "15px",
            borderRight: "1px solid lightgray",
            width: "50%",
            height: "75px"
          }}
        >
          <Typography variant="p" sx={{ fontSize: "12px", fontWeight: 500 }}>
            Vocabulary Exercise: Match greetings with Times of Day
          </Typography>

          <CompProgressActivities value={value}/>
        </Stack>

        <Stack
          sx={{
            borderRight: "1px solid lightgray",
            padding: "10px",
            width: "15%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#303972",
            height: "80px"
          }}
        >
          <Typography
            sx={{
              color: state === "En progreso" ? "#036B26" : "#344054",
              backgroundColor: state === "En progreso" ? "#E0FAE8" : "#F0F2F5",
              borderRadius: "20px",
              paddingRight: "10px",
              paddingLeft: "10px",
              paddingTop: "3px",
              paddingBottom: "3px",
              fontSize: "13px",
            }}
          >
            {state}
          </Typography>
        </Stack>

        <Stack
          sx={{
            borderRight: "1px solid lightgray",
            padding: "10px",
            width: "15%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#303972",
            height: "80px"
          }}
        >
          <Typography sx={{fontSize: "14px", color: "#FF462D"}}>{date}</Typography>
        </Stack>

        <Stack sx={{
            paddingTop: "10px",
            width: "20%", display: "flex",
            alignItems: "center",
            justifyContent: "center",}}>
          <StyledButton>IR A LA TAREA</StyledButton>
        </Stack>
      </TableBody>
    </TableContainer>
  );
};

export default CompCardActivitiesStudent;
