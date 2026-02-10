import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";
import './Layout.css'

const Layout = () => {
  return (
    <div className="main">
      <Header />

      <Outlet />

      <Footer />
    </div>
  );
};

export default Layout;
