import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import App from "./App";
import { ThemeContextProvider } from "./components/context/themeContext";

import { CounterContextProvider } from "./latihan/context/counterContext";
import Parent from "./latihan/Parent";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeContextProvider>
      <App />
    </ThemeContextProvider>

    {/* latihan */}
    {/* <CounterContextProvider>
      <Parent />
    </CounterContextProvider> */}
  </StrictMode>,
);
