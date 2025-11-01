import React, {useEffect} from "react";
import { ReactLenis, useLenis } from "@studio-freight/react-lenis";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./Pages/Home";
import About from "./Pages/About";
import Gallery from "./Pages/Gallery";
import Main from "./Pages/Main";


const ScrollEffect = () => {
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = (e) => {
      // console.log('Scroll progress:', e.scroll);
    };

    lenis?.on('scroll', handleScroll);

    return () => {
      lenis?.off('scroll', handleScroll);
    };
  }, [lenis]);

  return null;
};

const App = () => {
  return (

    <ReactLenis root>
      <ScrollEffect/>
      <>
        <Navbar />
        <Main />
        <Footer/>
      </>
    </ReactLenis>
  );
};

export default App;
