import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { router } from "./Routes/index";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@emotion/react";
import theme from "../theme";
import { Provider } from "react-redux";
import store from "./Redux/store"; 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <RouterProvider router={router} />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);
