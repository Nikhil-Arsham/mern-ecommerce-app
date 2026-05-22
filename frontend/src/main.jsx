import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

import { BrowserRouter } from "react-router-dom";

import { Toaster } from "react-hot-toast";

import CartProvider from "./context/CartContext";

import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <CartProvider>

      <BrowserRouter>

        <Toaster position="top-right" />

        <App />

      </BrowserRouter>

    </CartProvider>

  </React.StrictMode>
);