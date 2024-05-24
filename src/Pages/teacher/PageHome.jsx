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
        marginTop: "30px",
        height: "80vh",
        minHeight: "700px",
        flexWrap: "wrap",
      }}
    >
      <CompCards />
      <CompCardTable />
    </Stack>
  );
};

export default PageHome;
