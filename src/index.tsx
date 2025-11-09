import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { IphoneProPro } from "./screens/IphoneProPro";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <IphoneProPro />
  </StrictMode>,
);
