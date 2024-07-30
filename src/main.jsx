import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { router } from "./Routes/index";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@emotion/react";
import theme from "../theme";
import Paragraph from "./Components/bookComponents/a2/ui/Paragraph/Paragraph";
import SquareContainers from "./Components/bookComponents/a2/ui/SquareContainers/SquareContainers";
import PillsContainer from "./Components/bookComponents/a2/ui/PillsContainer/PillsContainer";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
    
    {/*   <RouterProvider router={router} /> */}

<div style={{ display: "flex", gap:"1rem"}}>
<PillsContainer label="texto de prueba" />



    </div>
  
    </ThemeProvider>
  </React.StrictMode>
);
