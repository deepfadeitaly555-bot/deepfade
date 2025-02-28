// import React, { useState } from "react";
import "./App.scss";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
// import Appointment from "./pages/Appointment/Appointment";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
// import Cart from "./pages/Cart/Cart";
import NoPage from "./pages/NoPage/NoPage";
import Navigation from "./components/Navigation/Navigation";
import Cookies from "./components/Cookies/Cookies";

// export const siteUrl = `https://saidtaibi.pythonanywhere.com`;

function App() {
  
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigation />} errorElement={<NoPage />}>
            <Route index element={<Home />} />
            {/* <Route path="/appointment" element={<Appointment />} /> */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* <Route path="/Cart" element={<Cart />} /> */}
            <Route path="*" element={<NoPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Cookies />
    </div>
  );
}

export default App;
