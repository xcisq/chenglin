import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/sigmar-one/400.css";
import "./index.css";
import App from "./App";
import { LanguageProvider } from "./context/LanguageContext";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <LanguageProvider>
            <App />
        </LanguageProvider>
    </StrictMode>,
);
