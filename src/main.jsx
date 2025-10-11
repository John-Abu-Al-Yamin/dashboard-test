// main.jsx
import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { ThemeProvider } from "./_components/theme-provider";
import { Toaster } from "sonner";
import "./i18n";
import { useTranslation } from "react-i18next";

// مكون بسيط مسؤول عن تغيير الاتجاه
function DirectionWrapper({ children }) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir; // يغير اتجاه الصفحة كلها
    document.documentElement.lang = i18n.language; // يغير كمان اللغة في <html lang="ar">
  }, [i18n.language]);

  return children;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <DirectionWrapper>
        <App />
        <Toaster position="top-center" />
      </DirectionWrapper>
    </ThemeProvider>
  </StrictMode>
);
