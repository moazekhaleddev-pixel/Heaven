import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "premium-react-loaders/styles";

let savedTheme;

try {
  savedTheme = window.localStorage.getItem("theme");
} catch {
  savedTheme = null;
}

if (savedTheme === "light" || savedTheme === "dark") {
  document.documentElement.dataset.theme = savedTheme;
} else {
  delete document.documentElement.dataset.theme;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
