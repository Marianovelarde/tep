import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { router } from "./Routes/index";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@emotion/react";
import theme from "../theme";
import Paragraph from "./Components/bookComponents/a2/ui/Paragraph/Paragraph";
import SquareContainers from "./Components/bookComponents/a2/ui/SquareContainers/SquareContainers";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
    
    {/*   <RouterProvider router={router} /> */}

<div style={{ display: "flex", gap:"1rem"}}>
<SquareContainers orange={true} height={200} width={300}>
  <Paragraph>texto</Paragraph>
</SquareContainers>

<SquareContainers blue={true}>
  <Paragraph>texto</Paragraph>
</SquareContainers>

<SquareContainers lightBlue={true}>
  <Paragraph>texto</Paragraph>
</SquareContainers>

<SquareContainers lightCyan={true}>
  <Paragraph>texto</Paragraph>
</SquareContainers>

<SquareContainers cyan={true}>
  <Paragraph>texto</Paragraph>
</SquareContainers>




    </div>
  
    </ThemeProvider>
  </React.StrictMode>
);
