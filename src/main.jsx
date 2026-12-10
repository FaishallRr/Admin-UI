import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";

import App from "./App";

import { CounterContextProvider } from "./latihan/context/counterContext";
import Parent from "./latihan/Parent";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}

    {/* latihan */}

    <CounterContextProvider>
      <Parent />
    </CounterContextProvider>
  </StrictMode>,
);
