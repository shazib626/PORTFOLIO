"use client";

import { useRef, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import KeyboardExperience from "@/components/KeyboardExperience";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <LoadingScreen onDone={() => setLoaded(true)} />
      {loaded && (
        <>
          <Navbar />
          <main>
            <KeyboardExperience onExplored={() => profileRef.current?.scrollIntoView({ behavior: "smooth" })} />
            <div ref={profileRef}>
              <About />
            </div>
            <Skills />
            <Projects />
            <Services />
            <Testimonials />
            <Blog />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
