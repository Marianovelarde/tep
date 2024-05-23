import { Stack } from "@mui/material";
import CompCards from "../../components/Cards/CompCards";
import CompCardTable from "../../components/Cards/CompCardTable";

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
