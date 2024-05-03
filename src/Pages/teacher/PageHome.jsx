import { Stack } from "@mui/material";
import CompCards from "../../Components/Cards/CompCards";
import CompCardTable from "../../Components/Cards/CompCardTable";

const PageHome = () => {
  return (
    <Stack
      sx={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        width: "100%",
        marginTop: "40px",
        height: "80vh",
      }}
    >
      <CompCards />
      <CompCardTable />
    </Stack>
  );
};

export default PageHome;
