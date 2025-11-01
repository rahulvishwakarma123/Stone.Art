import React from "react";
import Home from "./Home";
import About from "./About";
import Gallery from "./Gallery";
import EnhancedGallery from "./EnhancedGallery";
import CraftHeritage from "./CraftHeritage";
import VisionMission from "./VisionMission";
import TechnologyInnovation from "./TechnologyInnovation";
import ContactUs from "./ContactUs";
import StoneMurals from "./StoneMurals";
import StoneCladding from "./StoneCladding";
import FloorInlays from "./FloorInlays";
import DecorativeStoneArt from "./DecorativeStoneArt";

const Main = () => {
  return (
    <>
      <Home />
      <About />
      <EnhancedGallery />
      <CraftHeritage />
      <VisionMission />
      <TechnologyInnovation />
      <StoneMurals />
      <StoneCladding />
      <FloorInlays/>
      <DecorativeStoneArt/>
      <ContactUs />
    </>
  );
};

export default Main;
