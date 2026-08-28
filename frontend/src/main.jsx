import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { ClerkProvider } from "@clerk/react";

import App from "./App.jsx";
import "./index.css";
import AxiosProvider from "./components/AxiosProvider.jsx";
import SyncUser from "./components/SyncUser.jsx";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <BrowserRouter>
        <AxiosProvider>
          <SyncUser/>
          <App />
        </AxiosProvider>
      </BrowserRouter>
    </ClerkProvider>
  </StrictMode>
);