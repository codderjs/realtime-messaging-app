import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// CssBaseline is a Material UI component that provides a consistent baseline of CSS styles across all browsers
//  — a modern replacement for traditional CSS resets like normalize.css.
import CssBaseline from "@mui/material/CssBaseline";

createRoot(document.getElementById("root")).render(
  <>
    <CssBaseline />
    <App />
  </>
);
