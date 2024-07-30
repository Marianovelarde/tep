import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { router } from "./Routes/index";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@emotion/react";
import theme from "../theme";
import Paragraph from "./Components/bookComponents/a2/ui/Paragraph/Paragraph";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
    
    {/*   <RouterProvider router={router} /> */}

<div style={{background: "#ccc"}}>

    <Paragraph> texto de prueba </Paragraph>
    <Paragraph bold={true}> texto de prueba </Paragraph>
    <Paragraph bold={true} white={true}> texto de prueba </Paragraph>
    <Paragraph bold={true} accent={true}> texto de prueba </Paragraph>

    </div>
  
    </ThemeProvider>
  </React.StrictMode>
);
