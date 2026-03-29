import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import "@frontend/core/api-client";
import { App } from "@frontend/core/app";
import { ErrorBoundary } from "@frontend/shared/components/error-boundary/error-boundary";
import "@frontend/tokens.css";

const rootElement = document.getElementById("root");

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
}
