import React, { useMemo } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import store from "./redux/store";

const theme = createTheme({
  palette: {
    mode: "light", // or 'dark'
  },
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <App />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);
