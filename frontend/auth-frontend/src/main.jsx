import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";//routing
import App from "./App";//importing app.jsx
import "./index.css";//css styles

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);