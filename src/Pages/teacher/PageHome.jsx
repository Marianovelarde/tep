import { Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import CompCards from "../../Components/Cards/CompCards";
import CompCardTable from "../../Components/Cards/CompCardTable";
import CompCardGray from "../../Components/Cards/CompCardGray";

const PageHome = () => {

  const theme= useTheme()
  const xs= useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <Stack
      sx={{
        display: "flex",
        mt:'5%',
        alignItems: "center",
        width: "100%",
        height: "80vh",
        flexDirection:'column'
      }}
    >
      <Stack  sx={{width:'90%'}}>
        <CompCardGray  />
      </Stack>
      <CompCards  />
      <CompCardTable sx={{  marginBottom:'4%'}} />
    </Stack>
  );
};

export default PageHome;
