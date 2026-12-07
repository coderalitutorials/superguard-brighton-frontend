// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import App from "./App";
// import "./index.css";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <BrowserRouter>
//     <App />
//   </BrowserRouter>
// );

















import React, { useEffect } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import App from "./App.jsx";
import { getPageMetadata } from "./routes.js";
import "./index.css";

function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageMetadata(pathname);
    if (!page) return;

    document.title = page.title;

    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = page.description;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `https://superguardpestcontrol.uk${page.path}`;
  }, [pathname]);

  return null;
}

const root = document.getElementById("root");
const page = getPageMetadata(window.location.pathname);

const app = (
  <BrowserRouter>
    <PageMetadata />
    <App />
  </BrowserRouter>
);

if (page && root.dataset.prerendered === page.path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}