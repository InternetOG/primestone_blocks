import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CompanyInfo from "../components/CompanyInfo";


const RootLayout = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToId) return;
    window.scrollTo(0, 0);
  }, [location.key, location.state]);

  return (
    <>
    <CompanyInfo />
    <Header />
    <main>
      <Outlet />
    </main>
    <Footer />
    </>
  );
};

export default RootLayout;
