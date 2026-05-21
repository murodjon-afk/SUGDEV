import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import About from "./pages/About";
import Header from "./compo/Header";
import Footer from "./compo/Footer";
import Services  from "./pages/Services";
import Contact from "./pages/Contact";
import "./index.css";
import Portfolio from "./pages/Portfolio";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about" element={<About />} />
                        <Route path="/portfolio" element={<Portfolio/>} />

        <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<Contact />} />


      </Routes>
      <Footer></Footer>
    </BrowserRouter>
  </React.StrictMode>
);