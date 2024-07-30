import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { router } from "./Routes/index";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@emotion/react";
import theme from "../theme";
import { UnitTitleA2 } from "./Components/bookComponents/a2/ui/UnitTitle/UnitTitleA2";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
    
    {/*   <RouterProvider router={router} /> */}
<UnitTitleA2>4. Grammar: Present Simple vs Present Continuous</UnitTitleA2>

  
    </ThemeProvider>
  </React.StrictMode>
);
