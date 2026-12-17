import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import App from "./App";
import { ThemeContextProvider } from "./components/context/themeContext";

import Form from "./latihan/Form";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <ThemeContextProvider>
      <App />
    </ThemeContextProvider> */}

    <Form />
  </StrictMode>,
);
