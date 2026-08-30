import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import "./styles.css";
import { getRouter } from "./router";
import { initProgressiveImages } from "./lib/progressive-images";

const router = getRouter();

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(<RouterProvider router={router} />);
  initProgressiveImages();
}
