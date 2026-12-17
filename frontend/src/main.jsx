import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";

import App from "./App";
import { EmployeeProvider } from "./context/EmployeeContext";
import { Store } from "./app/Store";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={Store}>
      <EmployeeProvider>
        <App />
      </EmployeeProvider>
    </Provider>
  </React.StrictMode>
);