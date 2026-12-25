import React, { useEffect } from "react";
import { Link, useLocation } from "react-router";
import HeroSection from "../components/HeroSection";
import Products from "../components/Products";
import WhyPrimeStone from "../components/WhyPrimeStone";
import Gallery from "../components/Gallery";
import TeamSection from "../components/TeamSection";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollToId;
    if (!targetId) return;

    document
      .getElementById(targetId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location.state]);

  return (
    <>
      <HeroSection />
      <Products />
      <WhyPrimeStone />
      {/* <TeamSection /> */}
      <Gallery />
    </>
  );
};

export default Home;
